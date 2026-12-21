"""Check the actual extracted starter in an isolated directory on each desktop OS."""
import http.client
import json
import os
from pathlib import Path
import secrets
import subprocess
import sys
import tempfile
import threading
from unittest.mock import patch
import zipfile

with tempfile.TemporaryDirectory() as test:
    root=Path(test).resolve()
    with zipfile.ZipFile(sys.argv[1]) as package:
        package.extractall(root)
    app=root/"Creator OS"
    env=os.environ.copy()
    env.pop("CREATOR_WORKSPACE",None)

    def cli(*args, data=None):
        raw=subprocess.check_output([sys.executable,"-B","studio.py",*args],cwd=app,env=env,
                                    input=json.dumps(data or {},ensure_ascii=False).encode())
        return json.loads(raw)

    assert not cli("read")["hasProfile"]
    name="Café 東京"
    cli("profile","--revision","0",data={"name":name,"audience":"Artists"})
    assert cli("read","--section","profile")["profile"]["name"]==name
    sys.path.insert(0,str(app))
    import studio
    with studio.ThreadingHTTPServer(("127.0.0.1",0),studio.Board) as server:
        server.db=app/"workspace"/"studio.json"
        server.token=secrets.token_urlsafe(32)
        origin=f"http://127.0.0.1:{server.server_port}"
        link=origin+"/#key="+server.token
        # Only replace the OS handoff. The temporary page and HTTP requests are real.
        if sys.platform!="darwin":
            with patch("os.startfile" if os.name=="nt" else "subprocess.Popen") as launch:
                studio.open_board(server,link)
                page=server.launch_page
                assert link in page.read_text(encoding="ascii")
                assert server.token not in str(launch.call_args)
                arg=launch.call_args.args[0]
                assert str(page)==(arg if os.name=="nt" else arg[1])
        thread=threading.Thread(target=server.serve_forever,daemon=True)
        thread.start()
        try:
            def request(method,path,headers,body=None):
                client=http.client.HTTPConnection("127.0.0.1",server.server_port,timeout=8)
                try:
                    client.request(method,path,body,headers)
                    response=client.getresponse()
                    return response.status,json.loads(response.read())
                finally:
                    client.close()
            headers={"X-Creator-OS":server.token,"Origin":origin,"Content-Type":"application/json"}
            assert request("GET","/state",{})[0]==403
            status,state=request("GET","/state",headers)
            assert status==200 and state["profile"]["name"]==name
            if sys.platform!="darwin":
                assert not page.exists()
            body=json.dumps({"action":"profile","revision":1,"data":{"voice":"Plain"}})
            assert request("POST","/action",headers,body)[0]==200
            assert request("POST","/action",headers,body)[0]==409
            assert cli("read","--section","profile")["profile"]["voice"]=="Plain"
        finally:
            server.shutdown()
            thread.join()
print("Fresh ZIP, Unicode, local access, saves and stale edits passed.")
