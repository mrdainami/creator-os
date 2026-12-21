import tempfile, unittest, sys, json
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import studio as s

class Workspace(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.db=Path(tmp.name).resolve()/'studio.json'
    def run_action(self,action,key=None,**data):
        return s.commit(self.db,action,key,data,s.read(self.db)['revision'])
    def test_profile(self):
        self.assertFalse(s.read(self.db)['topics'])
        self.assertEqual(len(s.read(self.db.with_name('demo.json'))['topics']),1)
        d=self.run_action('profile',name='A',audience='B',voice='C')
        self.assertEqual(self.run_action('profile',style='A')['profile']['voice'],'C')
        with self.assertRaises(ValueError):s.commit(self.db,'profile',None,{'name':'Changed'},d['revision'])
        self.assertEqual(s.read(self.db)['profile']['name'],'A')
    def test_writing(self):
        self.run_action('profile',name='A',audience='B',voice='Plain')
        self.run_action('profile',hooks='Show the result',voiceSources='Walkthrough, intro and demo')
        with self.assertRaises(ValueError):s.writing(s.read(self.db))
        first=self.run_action('research',mode='discover',market='US',provider='Semrush')
        rid=first['requests'][0]['id']
        self.run_action('results',rid,source='Test',note='Offline',take='Fixture',
            keywords=[dict(term='mine',volume=100),dict(term='unselected',volume=5)],
            ideas=[dict(title='Show one take',angle='Demo',demo='A cut',goal='Build trust',references=[0])])
        d=s.read(self.db)
        i=d['selected']['idea']
        self.assertIsNone(s.writing(d)['brief'])
        self.assertEqual(s.writing(d)['progress'],'Preview only')
        self.assertEqual(s.read(self.db),d)
        self.assertEqual([row['term'] for row in s.writing(d)['evidence']],['mine'])
        self.assertFalse(d['projects'])
        p=self.run_action('choose',i,direction='Keep my edit')['projects'][0]
        self.run_action('opening',p['id'],opening='Here is the unedited take.')
        self.run_action('profile',hooks='Lead with a question',scriptPreferences='No countdown')
        other=self.run_action('add',title='Another',angle='Demo',demo='Other video',goal='Build trust')
        self.assertIsNone(s.writing(other)['brief'])
        w=s.writing(other,i)
        self.assertEqual(w['progress'],'Brief saved')
        self.assertEqual(w['brief']['opening'],'Here is the unedited take.')
        self.assertEqual(w['brief']['profile']['hooks'],'Show the result')
        self.assertEqual(w['profile']['hooks'],'Lead with a question')
        self.assertEqual(w['profile']['voice'],'Plain')
        self.assertEqual(w['profile']['scriptPreferences'],'No countdown')
        self.assertEqual(w['brief']['direction'],'Keep my edit')
        self.run_action('attach',p['id'],editorId='one')
        with self.assertRaises(ValueError):self.run_action('opening',p['id'],opening='Changed')
    def test_research(self):
        self.run_action('profile',name='A',audience='B')
        first=self.run_action('research',name='One',question='Q',provider='Semrush',market='US')
        second=self.run_action('research',name='Two',question='Q2',provider='Public web',market='US')
        rid=first['requests'][0]['id']
        result=dict(source='Offline test',note='Test',take='Changed angle',keywords=[dict(term='test',volume=0)],ideas=[dict(title='Test',demo='Example',angle='Demo',goal='Build trust',references=[0])])
        d=self.run_action('results',rid,**result)
        self.assertEqual(d['selected'],second['selected'])
        self.assertEqual(d['topics'][1]['keywords'][0]['volume'],0)
        with self.assertRaises(ValueError):self.run_action('results',rid,**result)
        iid=d['ideas'][0]['id']
        project=self.run_action('choose',iid)['projects'][0]
        self.run_action('update',iid,title='Something else')
        self.assertEqual(s.read(self.db)['projects'][0],project)
        self.run_action('attach',project['id'],editorId='one')
        with self.assertRaises(ValueError):self.run_action('verify',project['id'],editorId='elsewhere',pageVersion=2)
        self.assertEqual(s.read(self.db)['projects'][0]['stage'],'Linked')
        with self.assertRaises(ValueError):self.run_action('published',project['id'],url='https://example.com')
    def test_semrush_only(self):
        self.run_action('profile',name='A',audience='New makers')
        d=self.run_action('research',mode='discover',provider='Semrush',market='SG')
        topic=d['topics'][0]
        rid=d['requests'][0]['id']
        self.assertEqual(topic['mode'],'discover')
        result=dict(source='Semrush',note='Offline fixture',take='Search evidence only',
            keywords=[dict(term='record a course',volume=0)],
            pages=[dict(title='Video',url='https://www.youtube.com/watch?v=ABCDEFGHIJK',query='record a course',rank=2)],
            ideas=[dict(title='One lesson',angle='Demo',goal='Grow my audience',demo='Record it',fit='Course sales',references=[0,1])])
        with self.assertRaises(ValueError):self.run_action('results',rid,**result,videos=[dict(url='https://youtu.be/abcdefghijk',title='Video',views=100)])
        d=self.run_action('results',rid,**result)
        page=d['topics'][0]['pages'][0]
        self.assertEqual(page['videoUrl'],'https://youtu.be/ABCDEFGHIJK')
        self.assertNotIn('views',page)
        self.assertNotIn('multiple',page)
        p=self.run_action('choose',d['ideas'][0]['id'])['projects'][0]
        self.assertEqual(p['fit'],'Course sales')
        self.assertEqual(p['evidence'][1]['rank'],2)
        self.assertEqual(p['evidence'][0]['volume'],0)
        self.assertEqual(p['mode'],'discover')
        with self.assertRaises(ValueError):self.run_action('research',mode='explore',provider='Semrush',market='SG')
        d=self.run_action('research',mode='explore',provider='Public web',market='US',question='Teach faster?')
        self.assertEqual(d['topics'][0]['name'],'Teach faster?')
        self.assertEqual(len(d['topics']),2)

    def test_google_video_without_metadata(self):
        self.run_action('profile',name='Maker',audience='Students')
        run=self.run_action('research',mode='explore',question='How to record?',provider='Semrush',market='US')
        rid=run['requests'][0]['id']
        video=dict(url='https://youtu.be/ABCDEFGHIJK',query='how to record',rank=4)
        result=dict(source='Semrush',note='Fixture',take='Google ranking only',videos=[video])
        with self.assertRaises(ValueError):self.run_action('results',rid,**dict(result,videos=[dict(video,rank=-1)]))
        d=self.run_action('results',rid,**result)
        item=d['topics'][0]['videos'][0]
        self.assertIsNone(item['views'])
        self.assertEqual(item['rank'],4)
        self.assertNotIn('multiple',item)
        self.assertEqual(item['source'],'Semrush')

    def test_legacy(self):
        d=json.loads((s.BOARD/'sample.json').read_text(encoding="utf-8"))
        d.update(revision=1)
        self.db.write_text(json.dumps(d))
        self.assertFalse(s.read(self.db)['ideas'])
        d['profile']['name']='Custom studio'
        self.db.write_text(json.dumps(d))
        self.assertEqual(s.read(self.db)['profile']['name'],'Custom studio')
        self.assertEqual(len(s.read(self.db)['ideas']),3)

    def test_kit(self):
        self.run_action("profile",name="A",audience="Teachers",voice="Warm")
        self.run_action("kit",mode="My face",links="Courses https://example.org/",writtenVoice="Specific")
        img="iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII="
        self.run_action("asset",label="Portrait",group="Face",base64=img)
        state=self.run_action("asset",label="Laptop",group="Product",base64=img)
        face=state["kit"]["assets"][0]
        def project(title):
            i=self.run_action("add",title=title,angle="Tutorial",demo="Example",goal="Build trust")["selected"]["idea"]
            return self.run_action("choose",i)["projects"][0]
        first=project("First")
        self.run_action("campaign",first["id"],trackingLink="https://example.org/first",sponsor="SecretCampaign",mode="Faceless")
        second=project("Second")
        d=s.read(self.db)
        a=s.brandkit.brief(self.db,d,d["projects"][1])
        b=s.brandkit.brief(self.db,d,second)
        self.assertEqual(len(a["brand"]["assets"]),1)
        self.assertNotIn(face["file"],json.dumps(a))
        self.assertEqual(len(b["brand"]["assets"]),2)
        self.assertNotIn("SecretCampaign",json.dumps(b))
        self.assertNotIn("SecretCampaign",(s.brandkit.folder(self.db)/"brand/GUIDE.md").read_text(encoding="utf-8"))
        self.assertFalse(s.read(self.db.with_name("demo.json"))["kit"]["assets"])
        self.run_action("forget",face["id"])
        self.assertFalse(s.brandkit.location(self.db,face).exists())
        self.assertTrue(s.brandkit.brief(self.db,s.read(self.db),second)["needsFace"])
        with self.assertRaises(ValueError):self.run_action("kit",links="Bad javascript:alert(1)")
        with self.assertRaises(ValueError):self.run_action("kit",sponsor="Private")
        with self.assertRaises(ValueError):self.run_action("asset",label="Fake",group="Face",base64="PHNjcmlwdD4=")
        with self.assertRaises(ValueError):self.run_action("campaign",second["id"],trackingLink="https://user:secret@example.org")
        self.assertEqual(s.read(self.db)["kit"]["writtenVoice"],"Specific")

    def review_input(self):
        channel="https://www.youtube.com/@example"
        self.run_action('profile',name='Test',audience='Testers',channel=channel)
        videos=[dict(title=str(i),url='https://youtu.be/'+str(i).zfill(11),published='2024-01-0'+str(7-i),
                     views=100+i,first7=v) for i,v in enumerate([80,1,10,20,30,70,4])]
        return dict(channel=channel,date='2024-02-10',source='Creator export',format='long',videos=videos,
                    subscribers=120,totalViews=2500,consecutive=True,note='File',finding='Observation',next='What to film')

    def test_review_history(self):
        q=self.review_input()
        a=self.run_action("review",**q)["reviews"][0]
        self.assertEqual(a['videos'][0]['multiple'],4)
        self.assertNotIn("change",a['videos'][0])
        self.assertNotIn("multiple",a['videos'][2])
        with self.assertRaises(ValueError):self.run_action("review",**q)
        q.update(date='2024-02-12',subscribers=118,totalViews=2600)
        q["videos"][0]['views']+=20
        b=self.run_action("review",**q)
        self.assertEqual(b['reviews'][1],a)
        self.assertEqual(b['reviews'][0]['videos'][0]['change'],20)
        self.assertEqual(b['reviews'][0]['totalViewsChange'],100)
        self.assertEqual(b['reviews'][0]['subscribersChange'],-2)
        self.assertEqual(b['requests'],[])
        self.assertIsNone(b['selected']['idea'])
        self.assertNotIn('since',self.run_action('review',**dict(q,format='short'))['reviews'][0])
        self.run_action('profile',channel='@other')
        self.assertNotIn('since',self.run_action('review',**dict(q,channel='@other'))['reviews'][0])

    def test_review_validation(self):
        q=self.review_input()
        bad=[dict(source='Public YouTube'),dict(source='Semrush'),dict(channel='@other'),dict(date='2024-01-08'),
             dict(subscribers=True),dict(totalViews=-5),dict(videos=[]),dict(keyword="missing"),
             dict(videos=q['videos'][::-1]),dict(videos=q['videos'][:1]*2),
             dict(videos=[dict(q['videos'][0],url='https://example.net/watch?v=abc')])]
        for args in bad:
            with self.assertRaises(ValueError):self.run_action('review',**dict(q,**args))
        self.assertEqual(s.read(self.db)['reviews'],[])
        q['videos'][1]['first7']=None
        self.assertNotIn('multiple',self.run_action('review',**q)['reviews'][0]['videos'][0])
        q.update(date='2024-02-11',videos=[dict(x,first7=0) for x in q['videos']])
        self.assertNotIn('multiple',self.run_action('review',**q)['reviews'][0]['videos'][0])
        q.update(date='2024-02-12',videos=[dict(x,first7=None) for x in q['videos']],source='Public YouTube')
        self.assertNotIn('multiple',self.run_action('review',**q)['reviews'][0]['videos'][0])
        self.assertNotIn('review',s.UI)

if __name__=="__main__": unittest.main()
