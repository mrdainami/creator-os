const {chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process'),assert=require('assert/strict');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'Creator OS user ')),env={...process.env,CREATOR_WORKSPACE:tmp};
const output=process.env.REP||tmp,cli=(action,id,input={},extra=[])=>JSON.parse(cp.execFileSync('python3',['studio.py',action,...(id?['--id',id]:[]),...(action==='read'?[]:['--revision',String(read().revision)]),...extra],{env,input:JSON.stringify(input)})),read=()=>{
 const data=JSON.parse(cp.execFileSync('python3',['-c','import studio as s,json; print(json.dumps(s.read(s.HOME/"studio.json")))'],{env}))
 return {...data,topic:data.topics.find(t=>t.id===data.selected.topic),idea:data.ideas.find(i=>i.id===data.selected.idea)}
}
const servers=[],errs=[];let ctx,checks=0
const start=async demo=>{let s=cp.spawn('python3',['studio.py','serve','--print-link','--port','0',...(demo?['--demo']:[])],{env});servers.push(s);s.stderr.on('data',x=>console.error(String(x)));return new Promise(res=>s.stdout.once('data',b=>res(String(b).trim())))}
;(async()=>{try{
const url=await start(false),sample=await start(true)
ctx=await chromium.launchPersistentContext(path.join(tmp,'chrome'),{executablePath:process.env.TEST_CHROME,headless:true,viewport:{width:1400,height:880}})
const p=ctx.pages()[0],wait=t=>p.getByText(t,{exact:true}).first().waitFor(),click=t=>p.getByRole('button',{name:t,exact:true}).first().click(),fill=(k,v)=>p.fill('[name='+k+']',v),shot=async name=>{await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(output,name+'.png'),fullPage:true})}
p.setDefaultTimeout(4700);p.on('pageerror',err=>{console.log(err);errs.push(err.message)})
async function layout(name,width){
 const faults=await p.evaluate(()=>{let bad=[]
 const [country,source]=[...document.querySelectorAll('.runFields input,.runFields select')].map(e=>e.getBoundingClientRect())
 if(country?.width&&innerWidth>450&&(Math.abs(country.top-source.top)>1||Math.abs(country.height-source.height)>1))bad.push('country/source alignment')
 if(document.documentElement.scrollWidth>innerWidth)bad.push('body');for(const x of document.querySelectorAll('button,dialog,.sel,.card,select,.mainCols, .actions, .tabs,input,textarea')){let a=x.getBoundingClientRect();if(!a.width)continue;if(a.left<-.5||a.right>innerWidth+.5||(!x.matches('select,textarea,input')&&x.scrollWidth>x.clientWidth+2))bad.push(x.className+' '+x.innerText.slice(0,18));if(x.matches('button:not(.angle),.sel'))for(const y of x.children){let b=y.getBoundingClientRect();if(b.width&&Math.abs(a.y+a.height/2-b.y-b.height/2)>1.1)bad.push('center '+x.className)}}return bad});checks++;if(faults.length)errs.push([name,width,faults])
}
for(const [path,method] of [['/state','GET'],['/reference/example','GET'],['/action','POST']]){
 const origin=new URL(url).origin
 const res=await ctx.request.fetch(origin+path,{method,headers:{'X-Creator-OS':'1',Origin:origin,'Content-Type':'application/json'}})
 assert.equal(res.status(),403)
}
await p.goto(url);await wait('Who do you want to reach?');await shot('welcome')
await click('Set up my channel');await fill('name','North Studio');await fill('audience','Course creators');await p.locator('summary').click();await fill('voice','Demonstrate first');await click('Save channel');await wait('Discover');assert.equal(read().ideas.length,0)
cli('profile',null,{hooks:'Show what changed',voiceSources:'Tutorial, opening and demo',scriptPreferences:'Keep the live take'})
await p.reload()
await click('My brand');await wait('Show what changed');await wait('Tutorial, opening and demo')
await click('Edit profile');await fill('hooks','Show the finished lesson');await click('Save channel');await wait('Show the finished lesson')
await click('Descriptions & links')
await fill('writtenVoice','Open with the result.')
await fill('links','Lessons https://example.org/lessons')
await click('Save preferences');await wait('1 saved link')
await click('Thumbnail style')
await p.selectOption('[name=mode]','Faceless')
await fill('thumbnailStyle','One large object')
await click('Save preferences');await wait('Faceless')
await click('Add image')
await p.locator('[name=image]').setInputFiles({name:'Course logo.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=','base64')})
await p.selectOption('[name=group]','Logo')
await click('Save reference');await wait('Course logo')
await p.waitForFunction(()=>document.querySelector('[data-ref]').naturalWidth>0)
await click('Use in NamiCut');await wait('Copy folder path');await click('Close')
await click('Remove Course logo');await click('Remove from kit');await wait('Choose photos, logos or thumbnails to reuse')
assert.equal(read().kit.assets.length,0)
await shot('brand-kit')
for(const w of [1400,1024,812,600,390,320]){
 await p.setViewportSize({width:w,height:850});await layout('brand',w)
 await click('Thumbnail style');await layout('thumbnail',w);if(w===390)await shot('brand-mobile');await click('Close')
 await click('Add image');await layout('add-image',w);await click('Close')
}
await p.setViewportSize({width:1400,height:880})
await click('Discover')
const beforeGuide=read()
assert(!p.url().includes('key='))
assert.deepEqual(Object.keys(cli('read')).sort(),['counts','hasProfile','pending','revision','selected'])
assert.equal(cli('read',null,{},['--section','profile']).profile.name,'North Studio')
await click('Semrush setup')
await wait('3 · Sign in')
assert.equal(await p.locator('dialog a').first().getAttribute('href'),'https://developer.semrush.com/api/v4/semrush-mcp/access/')
await click('Close');assert.deepEqual(read(),beforeGuide)
await click('New research');assert.equal(await p.inputValue('[name=provider]'),'Public web')
assert.equal(await p.locator('input[name=mode]:checked').inputValue(),'discover')
assert.equal(await p.locator('[name=question]').isVisible(),false)
await p.selectOption('[name=provider]','Semrush');await fill('market','GB');assert.match(await p.locator('#providerHint').innerText(),/YouTube uploads first/);await shot('semrush-discover');await click('Save research request');await wait('Waiting for your agent')
let first=read();assert.equal(first.topic.mode,'discover');assert.equal(first.requests[0].mode,'discover')
cli('results',first.requests[0].id,{source:'Test fixture',note:'Offline test',take:'Show a lesson.',pages:[{title:'Course example',url:'https://example.org/'},{title:'Video in Google',url:'https://www.youtube.com/watch?v=ABCDEFGHIJK',query:'record a course',rank:3}],keywords:[{term:'record a course',volume:100}],videos:[{url:'https://youtu.be/kLBTYcMjyRc',title:'Video example',author:'Demo',age:'3 days',views:300,viewsSource:'Test fixture',comparableViews:[90,100,94,113,180],baseline:'Test only'}],ideas:[{title:'Record your first lesson',angle:'Tutorial',demo:'Film one take',goal:'Grow my audience',fit:'Show a lesson before selling a course.',references:[0,1,2,3]},{title:'Build a course',demo:'Arrange 3 lessons',angle:'Demo',goal:'Build trust'}]})
await wait('Record your first lesson');await wait('Show a lesson before selling a course.');await shot('new-discovery');await click('Market');await wait('record a course');await click('YouTube');await wait('≈3× channel median');await wait('≈3× · Demo');await p.locator('summary').click();await wait('5 prior uploads · 90, 100, 94, 113, 180 views');await wait('Video in Google');assert((await p.locator('.ref').last().innerText()).includes('Views unavailable'));assert((await p.locator('.ref').last().innerText()).includes('Google #3'));await p.getByRole('button',{name:'Use this reference'}).first().click();await p.waitForFunction(()=>idea().sources.length===3)
await click('Save');await click('Refine');await fill('prompt','Use a phone');await click('Save feedback');await p.waitForFunction(()=>list().some(x=>x.kind==='refine'))
let a=read();cli('update',a.idea.id,{title:'Film a lesson on your phone',request:a.requests.at(-1).id});await wait('Film a lesson on your phone')
await click('Choose for script');await click('Save project brief');await wait('Brief saved');let b=read(),project=b.projects[0].id
assert.equal(b.projects[0].profile.hooks,'Show the finished lesson')
cli('opening',project,{opening:'Watch this part again.'})
await p.reload();await click('View brief');await wait('Watch this part again.');await click('Close')
cli('attach',project,{editorId:'test-one'});await wait('Linked');assert(read().requests.at(-1).state==='pending')
cli('verify',project,{editorId:'test-one',pageVersion:1});await wait('Script on Page');cli('exported',project,{editorId:'test-one',exportId:'test-export'});await wait('Export ready')
await click('View brief');let [file]=await Promise.all([p.waitForEvent('download'),click('Download brief')]);assert(fs.readFileSync(await file.path(),'utf8').includes('Course example'));await click('Add YouTube link');await fill('url','https://youtu.be/kLBTYcMjyRc');await click('Save link');await wait('Published')
await click('New research');assert.equal(await p.inputValue('[name=provider]'),'Semrush');assert.equal(await p.inputValue('[name=market]'),'GB');await click('Close')
await click('Research again');assert.equal(await p.locator('input[name=mode]:checked').inputValue(),'discover');await p.locator('.modes label').last().click();await fill('question','Teach a lesson or show a full course?');await fill('name','Second run');await click('Save research request');await wait('Waiting for your agent')
assert.equal(read().topic.mode,'explore');assert.equal(read().topics[1].mode,'discover')
cli('results',read().requests.at(-1).id,{source:'Local fixture',take:'Another direction',note:'Offline',ideas:[{title:'Remake a lesson',angle:'Build',demo:'Film',goal:'Build trust'}]})
await wait('Remake a lesson');await click('YouTube');await p.getByText('No YouTube links',{exact:false}).waitFor();await click('Dismiss');await click('My ideas');await click('Dismissed');await click('Restore');await click('Saved');await wait('Film a lesson on your phone');await click('Published');await click('View in Discover');await wait('Watch video');await p.reload();await wait('Watch video');assert.equal(read().profile.voice,'Demonstrate first');assert.equal(read().topics.length,2)
await p.selectOption('[name=topic]',read().topics[0].id);await wait('Remake a lesson');await click('Choose for script');await click('Save project brief');await wait('Brief saved')
assert.equal(read().projects.length,2);assert.equal(read().projects[1].editorId,'test-one');assert.equal(read().projects[0].editorId,null)
cli('profile',null,{channel:'https://www.youtube.com/@northstudio'})
const snapshot={channel:read().profile.channel,date:'2024-01-17',format:'long',source:'Creator export',consecutive:true,subscribers:100,totalViews:1200,note:'Channel export',finding:'A useful demo',next:'Time the edit',
 videos:[300,95,150,100,50,240].map((first7,i)=>({url:'https://youtu.be/'+String(i).padStart(11,'0'),title:'Test video '+i,views:350,first7,published:'2024-01-0'+(6-i)}))}
cli('review',null,snapshot)
cli('review',null,{...snapshot,date:'2024-02-02',subscribers:130,totalViews:2000,search:{source:'Semrush',term:'Demo topic',market:'US',volume:100,date:'2024-01-31'}})
await p.goto(url+'#brand')
await wait('What stands out');await wait('3×');await wait('+800')
for(const width of [1300,1042,820,670,390,320]){
 await p.setViewportSize({width,height:920});await layout('review',width)
}
await p.selectOption('[name=reviewHistory]',{index:1});assert.match(await p.locator('.reviewSource').innerText(),/First snapshot/)
await p.selectOption('[name=reviewHistory]',{index:0});await click('Update in chat');await p.locator('#reviewPrompt').waitFor();await click('Close')
await click('Explore this idea');assert.equal(await p.inputValue('[name=question]'),snapshot.next);await click('Close')
assert.equal(read().reviews.length,2)
await p.goto(sample+'#namicut');await wait('Open NamiCut');await shot('guide');await click('Close');await p.locator('.angle').first().waitFor();await shot('discover')
for(let width of [1390,1160,1070,982,970,840,811,810,786,720,540,425,390,360,320]){
 await p.setViewportSize({width,height:875})
 for(const t of ['Why this idea','Market','YouTube']){await click(t);await layout(t,width)}
 await click('New research');await layout('New research',width);if(width===970)await shot('new-form');await p.locator('.modes label').last().click();await layout('Explore',width);await click('Close')
 await click('Help');await layout('Help',width);await p.locator('.guideItem').nth(2).click();await layout('Editor',width);await click('Close')
 await click('Help');await p.locator('.guideItem').nth(1).click();await layout('Semrush',width);await click('Close')
 if(width===390){await click('Why this idea');await shot('mobile')}
}
assert.equal(read().profile.name,'North Studio')
console.log(JSON.stringify({checks,errors:errs.slice(0,12)}));if(errs.length)process.exitCode=1
}finally{if(ctx)await ctx.close();servers.forEach(s=>s.kill());fs.rmSync(tmp,{recursive:true,force:true})}})()
