"""Creator OS. The board and the user's agent share the same local commands."""
import argparse
import secrets
import subprocess
import brandkit
import json
import os
import re
import sys
import tempfile
import threading
import uuid
from datetime import date
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
from statistics import median

ROOT = Path(__file__).resolve().parent
BOARD = ROOT / "board"
HOME = Path(os.environ["CREATOR_WORKSPACE"]).resolve() if "CREATOR_WORKSPACE" in os.environ else ROOT / "workspace"
GOALS = ["Grow my audience", "Build trust", "Sell my product"]
PROFILE = "name audience offer goal voice channel proof pillars competitors style hooks voiceSources scriptPreferences".split()
UI = {"kit","asset","forget","campaign","library","profile","research","select","add","update","save","dismiss","source","refine","cancel","choose","published","resume"}
ACTIONS = UI | {"review","results","attach","verify","exported","opening"}
MAX = 12000000


def uid():
    return uuid.uuid4().hex


def require(test, message):
    if not test:
        raise ValueError(message)


def text(row, key, required=True):
    value = row.get(key, "")
    require(isinstance(value,str) and len(value) <= 4000, "Invalid " + key)
    require(not required or value.strip(), "Missing " + key)
    return value.strip()


def find(rows, key):
    return next((r for r in rows if r["id"] == key), None)


def one(rows, key):
    item = find(rows,key)
    require(item, "Selection changed. Reopen the item.")
    return item


def youtube(url):
    u = urlsplit(url)
    video = ""
    if u.scheme == "https" and u.netloc in ("www.youtube.com","youtube.com","m.youtube.com","youtu.be"):
        if u.netloc == "youtu.be":
            video = u.path[1:]
        elif u.path == "/watch":
            video = parse_qs(u.query).get("v",[""])[0]
        elif u.path.startswith(("/shorts/","/live/","/embed/")):
            video = u.path.split("/")[2]
    require(re.fullmatch("[a-zA-Z0-9_-]{11}",video),"Use a YouTube video URL")
    return "https://youtu.be/" + video


def blank():
    return dict(revision=0,profile={k:GOALS[0] if k=="goal" else "" for k in PROFILE},
                topics=[],ideas=[],projects=[],requests=[],selected=dict(topic=None,idea=None),provider="Semrush")


def board_file(name):
    path=BOARD/name
    require(path.resolve()==path and path.is_file() and path.stat().st_size<=MAX, "Restore the original board files")
    return path

def check_db(db):
    require(db.parent.resolve()==db.parent.absolute() and not db.parent.is_symlink() and not db.is_symlink(), "Keep the workspace and its data in ordinary local files")
    if db.exists():
        require(db.is_file() and db.stat().st_nlink==1 and db.stat().st_size<=MAX, "Check the workspace data file")

def read(db):
    check_db(db)
    sample = json.loads(board_file("sample.json").read_text(encoding="utf-8"))
    if db.exists():
        d = json.loads(db.read_text(encoding="utf-8"))
        # An untouched v1 install contains only the factory seed. Leave edited work alone.
        if db.name == "studio.json" and dict(d,revision=0)==sample:
            d = dict(blank(), revision=d["revision"])
    else:
        d = sample if db.name == "demo.json" else blank()
    d.setdefault("reviews",[])
    brandkit.init(d)
    d["demo"] = db.name == "demo.json"
    for k in PROFILE:
        d["profile"].setdefault(k,"")
    for t in d["topics"]:
        t.setdefault("pages",[])
        t.setdefault("goal",d["profile"]["goal"])
    for p in d["projects"]:
        p.setdefault("stage","Linked" if p.get("editorId") else "Brief saved")
    return d


def search_result(row, raw):
    # Google rank belongs to a query. It never supplies YouTube views.
    row["query"]=text(raw,"query",False)
    rank=raw.get("rank")
    if rank is not None:
        require(type(rank) is int and rank>0 and row["query"],"A Google position needs its search query")
        row["rank"]=rank


def validate_result(t, data):
    for key in ("source","note","take"):
        t[key] = text(data,key)
    t["date"] = date.today().isoformat()
    specs = {"keywords":["term"],"videos":["url"],"pages":["title","url"]}
    for kind,fields in specs.items():
        rows=data.get(kind,[])
        require(type(rows) is list and len(rows)<=100,"Limit each report to 100 results")
        t[kind]=[]
        for raw in rows:
            require(isinstance(raw,dict),"Expected evidence fields")
            row={k:text(raw,k) for k in fields}
            row.update(id=uid(),note=text(raw,"note",False))
            row["source"]=text(raw,"source",False) or t["source"]
            if kind!="keywords":search_result(row,raw)
            if kind=="keywords":
                for k in ("volume","kd","cpc"):
                    value=raw.get(k)
                    require(value is None or (type(value) in (int,float) and 0<=value<=1e14),"Check "+k)
                    row[k]=value
                require(row["kd"] is None or row["kd"]<=100,"Check keyword difficulty")
            if kind=="pages":
                brandkit.valid_link(row["url"])
                # Detect YouTube links in ranking rows without moving them or breaking reference indices.
                try:
                    row["videoUrl"]=youtube(row["url"])
                except ValueError:
                    pass
            if kind=="videos":
                row["url"]=youtube(row["url"])
                row["videoUrl"]=row["url"]
                row["title"]=text(raw,"title",False) or ("YouTube result for "+text(raw,"query"))
                for field in ("author","age","viewsSource"):
                    row[field]=text(raw,field,False)
                views=raw.get("views")
                require(views is None or (type(views) is int and views>=0),"Use an observed view count or omit views")
                if views is not None:
                    require(row["viewsSource"],"Include the source of YouTube views or omit views")
                row["views"]=views
                peers=raw.get("comparableViews",[])
                require(type(peers) is list and len(peers)<=30 and all(type(v) is int and v>=0 for v in peers),"Check comparable views")
                if type(views) is int and len(peers)>=5 and median(peers)>0:
                    require(row["author"] and row["age"],"Include channel and age for a view comparison")
                    row.update(comparableViews=peers,baseline=text(raw,"baseline"),multiple=round(views/median(peers),1))
            t[kind].append(row)
    t["state"]="complete"


def evidence(t):
    return t["keywords"]+t["videos"]+t["pages"]


def add(d,t,data):
    idea={k:text(data,k) for k in ("title","demo","angle","goal")}
    require(idea["goal"] in GOALS,"Unknown goal")
    refs=data.get("references",[])
    bits=evidence(t)
    require(type(refs) is list and all(type(i) is int and 0<=i<len(bits) for i in refs),"Check source indices")
    idea.update(id=uid(),topic=t["id"],sources=[bits[i]["id"] for i in refs],saved=False,
                note=text(data,"note",False),why=text(data,"why",False),fit=text(data,"fit",False))
    d["ideas"].append(idea)
    return idea


def select(d,t,x=None):
    if not x:
        items=[i for i in d["ideas"] if i["topic"]==t["id"] and not i.get("dismissed")]
        x=find(items,t.get("last")) or next((i for i in items if i["goal"]==t["goal"]),None) or next(iter(items),None)
    t["last"]=x["id"] if x else None
    d["selected"]=dict(topic=t["id"],idea=t["last"])


def review_day(row, field):
    value=text(row,field)
    require(re.fullmatch(r"\d{4}-\d{2}-\d{2}",value),"Use YYYY-MM-DD for "+field)
    day=date.fromisoformat(value)
    require(day<=date.today(),"Check the date of "+field)
    return day


def review_count(row, field, optional=True):
    value=row.get(field)
    if optional and value is None:return None
    require(type(value) is int and 0<=value<=2**53-1,"Check "+field)
    return value


def save_review(d,data):
    channel=text(d["profile"],"channel")
    require(text(data,"channel")==channel,"Check the channel in My brand first")
    day=review_day(data,"date")
    kind=text(data,"format")
    require(kind in ("long","short"),"Review long videos and Shorts separately")
    source=text(data,"source")
    require(source in ("Public YouTube","YouTube Analytics","Creator export"),"Use a YouTube source for video counts")
    prior=next((s for s in d["reviews"] if s["channel"]==channel and s["format"]==kind),None)
    if prior:require(prior["date"]<day.isoformat(),"Already reviewed through "+prior["date"]+". Use the saved review until new data arrives.")
    s=dict(id=uid(),channel=channel,date=day.isoformat(),format=kind,source=source,
           subscribers=review_count(data,"subscribers"),totalViews=review_count(data,"totalViews"),
           rounded=data.get("rounded") is True, consecutive=data.get("consecutive") is True,
           videos=[],note=text(data,"note"),finding=text(data,"finding"),next=text(data,"next"))
    rows=data.get("videos")
    require(isinstance(rows,list) and 1<=len(rows)<=30,"Include 1 to 30 real uploads")
    seen=set()
    last=day
    for raw in rows:
        require(isinstance(raw,dict),"Check the video rows")
        video_link=text(raw,"url")
        path=urlsplit(video_link).path
        require(not path.startswith("/live/") and (kind=="short" or not path.startswith("/shorts/")),
                "Use only uploads of the selected format")
        url=youtube(video_link)
        require(url not in seen,"Only include each upload once")
        seen.add(url)
        published=review_day(raw,"published")
        require(published<=last,"List uploads newest first, through the review date")
        last=published
        week=review_count(raw,"first7")
        if week is not None:
            require(source!="Public YouTube" and (day-published).days>=6,
                    "First-week views require seven complete reporting days from analytics or an export")
        s["videos"].append(dict(title=text(raw,"title"),url=url,published=published.isoformat(),
                                views=review_count(raw,"views",False),first7=week))
    if prior:
        s["since"]=prior["date"]
        prior_rows={v["url"]:v for v in prior["videos"]}
        for metric in ("subscribers","totalViews"):
            if s[metric] is not None and prior[metric] is not None:
                s[metric+"Change"]=s[metric]-prior[metric]
        for v in s["videos"]:
            if v["url"] in prior_rows:
                v["change"]=v["views"]-prior_rows[v["url"]]["views"]
    # A missing peer breaks the window. Never skip it to improve the baseline.
    if s["consecutive"]:
        for i,v in enumerate(s["videos"]):
            peers=[p["first7"] for p in s["videos"][i+1:i+6]]
            if v["first7"] is None or len(peers)<5 or None in peers:continue
            baseline=median(peers)
            if baseline:
                v.update(baseline=baseline,multiple=round(v["first7"]/baseline,1))
    if data.get("search"):
        raw=data["search"]
        require(isinstance(raw,dict) and text(raw,"source")=="Semrush" and not data.get("keyword"),
                "Use one verified Semrush result or a saved keyword")
        s["search"]=dict(term=text(raw,"term"),volume=review_count(raw,"volume",False),
                         date=review_day(raw,"date").isoformat(),market=text(raw,"market"))
    if data.get("keyword"):
        term=text(data,"keyword")
        match=next(((t,k) for t in d["topics"] if t["source"]=="Semrush" and t.get("state")=="complete"
                    for k in t["keywords"] if k["id"]==term and k["source"]=="Semrush"),None)
        require(match,"Choose an existing Semrush keyword from saved research")
        topic,kw=match
        s["search"]=dict(term=kw["term"],volume=kw.get("volume"),market=topic["market"],date=topic["date"],topic=topic["id"])
    d["reviews"].insert(0,s)


def change(d,action,key,data):
    today=date.today().isoformat()
    if action=="profile":
        p=d["profile"]
        for k in PROFILE:
            if k in data: p[k]=text(data,k,False)
        require(p["name"] and p["audience"],"Enter a name and audience")
        require(p["goal"] in GOALS,"Choose a goal")
        return
    require(d["profile"]["name"],"Set up your channel first")
    if action=="review":
        return save_review(d,data)
    if action=="kit":
        return brandkit.update(d["kit"],data)
    if action=="campaign":
        return brandkit.update(one(d["projects"],key).setdefault("campaign",{}),data,video=True)
    if action in ("asset","forget","library"):
        return
    if action=="research":
        goal=data.get("goal",d["profile"]["goal"])
        provider=text(data,"provider")
        require(goal in GOALS and provider in ("Public web","Semrush"),"Invalid research options")
        mode=text(data,"mode",False) or "explore"
        require(mode in ("discover","explore"),"Choose Discover or Explore")
        question=text(data,"question",mode=="explore") or "What should I film next for my audience?"
        name=text(data,"name",False) or ("Find new ideas" if mode=="discover" else question[:70])
        t=dict(id=uid(),mode=mode,name=name,question=question,market=text(data,"market"),
               goal=goal,source=provider,note="New request",date=today,keywords=[],videos=[],pages=[],take="",state="pending")
        d["topics"].insert(0,t)
        select(d,t)
        d["requests"].append(dict(id=uid(),kind="research",topic=t["id"],prompt=t["question"],state="pending",provider=provider,mode=mode))
        return
    if action in ("results","cancel"):
        req=one(d["requests"],key)
        require(req["state"]=="pending","Request already handled")
        if action=="cancel":
            require(req["kind"]!="script","Use the project to resume this handoff")
            req["state"]="cancelled"
            if req["kind"]=="research":one(d["topics"],req["topic"])["state"]="cancelled"
            return
        require(req["kind"]=="research","Choose a research request")
        t=one(d["topics"],req["topic"])
        validate_result(t,data)
        for item in data.get("ideas",[]):add(d,t,item)
        if d["selected"]["topic"]==t["id"]:select(d,t)
        req["state"]="complete"
        return
    if action=="opening":
        project=one(d["projects"],key)
        require(project["stage"]=="Brief saved","Edit the opening on the linked Page instead.")
        project["opening"]=text(data,"opening")
        return
    if action in ("attach","verify","exported","published","resume"):
        p=one(d["projects"],key)
        if action=="resume":
            d["selected"]=dict(topic=one(d["ideas"],p["idea"])["topic"],idea=p["idea"],project=key)
            return
        if action=="published":
            p.update(url=youtube(text(data,"url")),stage="Published")
        else:
            require(p["stage"]!="Published","Project already published")
            editor=text(data,"editorId")
            if action=="attach":
                require(not p.get("editorId") and not any(q.get("editorId")==editor for q in d["projects"]),"Already linked. Verify the existing project.")
                p.update(editorId=editor,stage="Linked")
                return
            require(editor==p.get("editorId"),"Wrong editor project")
            if action=="verify":
                version=data.get("pageVersion")
                require(type(version) is int and version>=max(1,p.get("pageVersion",0)),"Check the Page version")
                p.update(pageVersion=version,stage="Script on Page")
            elif action=="exported":
                require(p.get("pageVersion"),"Verify the Page first")
                p.update(exportId=text(data,"exportId"),stage="Export ready")
        for r in d["requests"]:
            if r.get("project")==key:r["state"]="complete"
        return
    if action=="select" and find(d["topics"],key):
        select(d,one(d["topics"],key))
        return
    if action=="add":
        t=find(d["topics"],key)
        if not t and not key:
            t=dict(id=uid(),name="My own ideas",question="What can I demonstrate?",source="My notes",market="",goal=d["profile"]["goal"],note=today,date=today,keywords=[],videos=[],pages=[],take="",state="complete")
            d["topics"].insert(0,t)
        require(t,"Unknown research run")
        x=add(d,t,data)
        x["saved"]=True
        select(d,t,x)
        return
    x=one(d["ideas"],key)
    t=one(d["topics"],x["topic"])
    if action=="select":select(d,t,x)
    elif action=="save":x["saved"]=not x["saved"]
    elif action=="dismiss":
        x["dismissed"]=not x.get("dismissed")
        if d["selected"]["idea"]==key:select(d,t)
    elif action=="source":
        sid=one(evidence(t),text(data,"source"))["id"]
        ids=x["sources"]
        if sid in ids: ids.remove(sid)
        else: ids.append(sid)
    elif action=="refine":
        select(d,t,x)
        d["requests"].append(dict(id=uid(),kind="refine",idea=key,prompt=text(data,"prompt"),state="pending"))
    elif action=="update":
        for k in ("title","demo","angle","goal","note","why","fit"):
            if k in data:x[k]=text(data,k,k not in ("note","why","fit"))
        require(x["goal"] in GOALS,"Unknown goal")
        if data.get("request"):
            r=one(d["requests"],data["request"])
            require(r.get("idea")==key and r["state"]=="pending","Feedback already handled")
            r["state"]="complete"
    elif action=="choose":
        select(d,t,x)
        p=next((p for p in d["projects"] if p["idea"]==key),None)
        if not p:
            p=dict(id=uid(),idea=key,title=x["title"],demo=x["demo"],angle=x["angle"],direction=text(data,"direction",False) or x["note"],
                   why=x.get("why",""),fit=x.get("fit",""),mode=t.get("mode"),goal=x["goal"],profile=d["profile"],evidence=[s for s in evidence(t) if s["id"] in x["sources"]],
                   source=t["source"],market=t["market"],date=t.get("date",today),editorId=None,stage="Brief saved")
            d["projects"].insert(0,p)
            d["requests"].append(dict(id=uid(),kind="script",project=p["id"],prompt="Draft "+x["title"],state="pending"))
        d["selected"]["project"]=p["id"]


def commit(db,action,key,data,revision):
    check_db(db)
    db.parent.mkdir(exist_ok=True,parents=True,mode=0o700)
    lockfile=db.parent/".lock"
    require(not lockfile.is_symlink() and (not lockfile.exists() or
            (lockfile.is_file() and lockfile.stat().st_nlink==1)), "Unexpected lock link")
    # Closing the descriptor releases the OS lock, including on failed writes.
    with lockfile.open("a+b") as lock:
        if os.name=="nt":
            import msvcrt
            lock.seek(0)
            msvcrt.locking(lock.fileno(),msvcrt.LK_LOCK,1)
        else:
            import fcntl
            fcntl.flock(lock,fcntl.LOCK_EX)
        d=read(db)
        require(d["revision"]==revision,"A newer edit exists. Refresh and try again.")
        require(isinstance(data,dict),"Expected an object")
        change(d,action,key,data)
        added=removed=None
        if action=="asset":
            added=brandkit.upload(db,d["kit"],data)
        if action=="forget":
            asset=one(d["kit"]["assets"],key)
            removed=brandkit.location(db,asset)
            d["kit"]["assets"].remove(asset)
        d["revision"]+=1
        raw=json.dumps(d,ensure_ascii=False,indent=2,allow_nan=False)
        require(len(raw.encode())<MAX,"Workspace full. Archive a copy first.")
        with tempfile.NamedTemporaryFile(dir=db.parent,mode="w",encoding="utf-8",delete=False) as tmp:
            tmp.write(raw+"\n")
        try:
            if action in ("library","kit","asset","forget") or (action=="profile" and brandkit.folder(db).exists()):
                if added:
                    brandkit.prepare(db)
                    brandkit.atomic(*added)
                brandkit.sync(db,d)
            os.replace(tmp.name,db)
        except Exception:
            Path(tmp.name).unlink(missing_ok=True)
            if added: added[0].unlink(missing_ok=True)
            raise
        if removed: removed.unlink(missing_ok=True)
        return d


def context(d, section=None, key=None):
    """Expose counts by default and one requested record at a time."""
    out=dict(revision=d["revision"], hasProfile=bool(d["profile"]["name"]), selected=d["selected"],
             pending=[r["id"] for r in d["requests"] if r["state"]=="pending"],
             counts={k:len(d[k]) for k in ("topics","projects","ideas","reviews")})
    if section in ("profile","kit"):
        out[section]=d[section]
    elif section:
        rows=d[section]
        if key:
            out[section]=[one(rows,key)]
        else:
            out[section]=[{k:r[k] for k in ("id","date","state","stage","format","name","title") if k in r}
                          for r in rows[:30]]
    return out


def writing(d, key=None):
    """Preview one idea without choosing it. Preserve any existing brief separately."""
    idea=one(d["ideas"],key or d["selected"].get("idea"))
    topic=one(d["topics"],idea["topic"])
    brief=next((p for p in d["projects"] if p["idea"]==idea["id"]),None)
    return dict(revision=d["revision"], profile=d["profile"], idea=idea, brief=brief,
                progress=brief["stage"] if brief else "Preview only",
                market=topic["market"],date=topic.get("date"),source=topic["source"],
                evidence=[s for s in evidence(topic) if s["id"] in idea["sources"]])


class Board(BaseHTTPRequestHandler):
    timeout=12

    def log_message(self,*args):pass

    def sendbody(self,status,obj,kind="application/json"):
        body=obj if isinstance(obj,bytes) else json.dumps(obj,ensure_ascii=False).encode()
        self.send_response(status)
        for k,v in [("Content-Type",kind+"; charset=utf-8"),("Content-Length",str(len(body))),
                    ("Cache-Control","no-store"),("Cross-Origin-Resource-Policy","same-origin"),("X-Frame-Options","DENY"),("X-Content-Type-Options","nosniff"),
                    ("Referrer-Policy","no-referrer"),("Content-Security-Policy","default-src 'none'; connect-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src blob: data: https://i.ytimg.com; font-src data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")]:
            self.send_header(k,v)
        self.end_headers()
        self.wfile.write(body)

    def allowed(self):
        h="127.0.0.1:"+str(self.server.server_port)
        return (self.headers.get("Host")==h and self.headers.get("Sec-Fetch-Site","none") in ("same-origin","none")
                and secrets.compare_digest(self.headers.get("X-Creator-OS","").encode(),self.server.token.encode()) and
                (self.headers.get("Origin")=="http://"+h or (self.command=="GET" and "Origin" not in self.headers)))

    def do_GET(self):
        if self.headers.get("Host")!="127.0.0.1:"+str(self.server.server_port):
            return self.sendbody(403,{})
        try:
            return self.get_local()
        except (OSError,ValueError,KeyError,TypeError,AttributeError):
            return self.sendbody(409,{"message":"Check the local workspace and board files."})

    def get_local(self):
        files={"/":("index.html","text/html"),"/studio.css":("studio.css","text/css"),"/studio.js":("studio.js","text/javascript")}
        if self.path in files:
            name,kind=files[self.path]
            return self.sendbody(200,board_file(name).read_bytes(),kind)
        if not self.allowed():return self.sendbody(403,{})
        if self.path.startswith("/reference/"):
            db=self.server.db
            ref=find(read(db)["kit"]["assets"],self.path[len("/reference/"):])
            if ref:
                try:
                    f=brandkit.location(db,ref)
                    return self.sendbody(200,f.read_bytes(),{"jpg":"image/jpeg","png":"image/png","webp":"image/webp"}[f.suffix[1:]])
                except (OSError,ValueError,KeyError):
                    pass
            return self.sendbody(404,{})
        if self.path=="/state":
            clear_launch_page(self.server)
            return self.sendbody(200,dict(read(self.server.db),kitSupport=True))
        self.sendbody(404,{})

    def do_POST(self):
        if self.path!="/action" or not self.allowed() or self.headers.get("Content-Type")!="application/json":
            return self.sendbody(403,{})
        try:
            n=int(self.headers["Content-Length"])
            require(0<n<=MAX,"Invalid request length")
            r=json.loads(self.rfile.read(n))
            require(isinstance(r,dict) and r["action"] in UI,"Unsupported action")
            result=commit(self.server.db,r["action"],r.get("id"),r.get("data",{}),r["revision"])
            if r["action"]=="library":result["libraryPath"]=str(brandkit.folder(self.server.db))
        except (ValueError,TypeError,KeyError,AttributeError,OSError) as err:
            return self.sendbody(409,{"message":str(err)})
        self.sendbody(200,result)


def clear_launch_page(server):
    page=getattr(server,"launch_page",None)
    if page:
        try:
            page.unlink(missing_ok=True)
        except OSError:
            return  # A browser may still hold the file. Retry on the next refresh.
        server.launch_page=None


def open_board(server,link):
    if sys.platform=="darwin":
        result=subprocess.run(["/usr/bin/osascript","-"], input='open location "'+link+'"\n',
                              text=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        require(result.returncode==0,"Could not open the board. Check your default browser.")
        return
    # Pass a temporary private file to the desktop, keeping the key out of process arguments.
    with tempfile.NamedTemporaryFile(mode="w",encoding="ascii",suffix=".html",delete=False) as page:
        server.launch_page=Path(page.name)
        page.write('<!doctype html><meta name="referrer" content="no-referrer">'
                   '<meta http-equiv="refresh" content="0;url='+link+'"><title>Creator OS</title>')
    cleanup=threading.Timer(60,clear_launch_page,args=(server,))
    cleanup.daemon=True
    cleanup.start()
    try:
        if os.name=="nt":
            os.startfile(page.name)
        else:
            subprocess.Popen(["/usr/bin/xdg-open",page.name],stdin=subprocess.DEVNULL,
                             stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    except OSError:
        raise ValueError("Could not open the board. Check your desktop and default browser.") from None


def main():
    if os.name=="nt":
        for stream in (sys.stdin,sys.stdout):
            if stream and not stream.isatty():
                stream.reconfigure(encoding="utf-8-sig" if stream is sys.stdin else "utf-8")
    ap=argparse.ArgumentParser()
    ap.add_argument("action",choices=["serve","read","writing","packaging"]+sorted(ACTIONS))
    ap.add_argument("--request")
    ap.add_argument("--section",choices=["profile","kit","requests","topics","projects","reviews","ideas"])
    launch=ap.add_mutually_exclusive_group()
    launch.add_argument("--open",action="store_true",help="Open a private board tab (default)")
    launch.add_argument("--print-link",action="store_true",help="Print a sensitive launch link instead of opening it")
    ap.add_argument("--port",type=int,default=47836)
    ap.add_argument("--revision",type=int)
    ap.add_argument("--id")
    ap.add_argument("--demo",action="store_true")
    a=ap.parse_args()
    db=HOME/("demo.json" if a.demo else "studio.json")
    if a.action=="serve":
        server=ThreadingHTTPServer(("127.0.0.1",a.port),Board)
        server.db=db
        server.token=secrets.token_urlsafe(32)
        link="http://127.0.0.1:"+str(server.server_port)+"/#key="+server.token
        try:
            if a.print_link:
                print(link,flush=True)
            else:
                open_board(server,link)
                print("Board started on port",server.server_port,flush=True)
            server.serve_forever()
        finally:
            clear_launch_page(server)
            server.server_close()
        return
    if a.action=="read":return print(json.dumps(context(read(db),a.section,a.id),ensure_ascii=False,indent=2))
    if a.action=="packaging":
        d=read(db)
        key=a.id or d["selected"].get("project")
        if not key:
            key=next((p["id"] for p in d["projects"] if p["idea"]==d["selected"]["idea"]),None)
        project=one(d["projects"],key)
        return print(json.dumps(brandkit.brief(db,d,project),ensure_ascii=False,indent=2))
    if a.action=="writing":return print(json.dumps(writing(read(db),a.id),ensure_ascii=False,indent=2))
    data=json.load(sys.stdin) if not sys.stdin.isatty() else {}
    if a.request:data["request"]=a.request
    d=commit(db,a.action,a.id,data,a.revision)
    if a.action=="library":return print(json.dumps(dict(revision=d["revision"],path=str(brandkit.folder(db)))))
    print(json.dumps(dict(revision=d["revision"],selected=d["selected"],pending=[r["id"] for r in d["requests"] if r["state"]=="pending"])))

if __name__=="__main__":
    try:main()
    except (ValueError,KeyError,TypeError,AttributeError,OSError) as exc:sys.exit(str(exc))
