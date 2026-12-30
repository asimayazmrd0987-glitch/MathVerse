"""MathVerse 24 focused Chromium checks. Run after npm run offline."""
from browser import port, ROOT, sync_playwright, tempfile, os, subprocess, shutil, time
from pathlib import Path
import urllib.request, json
def run(pw,site):
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':1380,'height':920},accept_downloads=True,has_touch=True,is_mobile=True)
 p.set_default_timeout(12000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(e.stack))
 def delay_render(route):
  p.evaluate("window.dispatchEvent(new Event('resize'))")
  time.sleep(.35)
  route.continue_()
 p.route('**/render.js',delay_render,times=1)
 def route(k,s):
  p.goto(site+'#'+k,wait_until='domcontentloaded');p.wait_for_selector(s,state='attached')
 def click(s):p.locator(s).first.click()
 def shot(name):
  if os.getenv("MV_SHOTS"):p.screenshot(path=os.getenv("MV_SHOTS")+"/"+name+".png")
 def sign(name,k):
  route('account','#user20');p.fill('#user20',name);p.fill('#pass20','test-only-2399');click('[data-campus='+k+']');p.wait_for_selector('[data-campus=logout]')
 def logout():
  route('account','[data-campus=logout]');click('[data-campus=logout]');p.wait_for_selector('#user20')
 route('departments','#hero20');shot('desktop23')
 click('#toggleHero22');assert '30 mA' in p.inner_text('#featured22')
 p.set_viewport_size({'width':360,'height':800});p.wait_for_timeout(300);shot('mobile23')
 for k,s in [('missions','.missionGrid23'),('circuit-lab','#board22'),('subnets','#ip21'),('roadmap','.path20'),('portfolio','.missionGrid23'),('account','#locale20'),('beam','#bench21')]:
  route(k,s)
  assert p.evaluate('document.body.scrollWidth<=360&&document.querySelector("#work").scrollWidth<=361'),k
 print("PASS mobile navigation and widths")
 click('[data-view=measure]');p.fill('#paste21','4,7\n6,22');click('#pin21');p.fill('#reflection20','First observation')
 route('roadmap','.path20');route('beam','#bench21')
 assert p.input_value('#paste21')=='4,7\n6,22' and 'Replace' in p.inner_text('#pin21')
 click('#twins23 summary');p.wait_for_selector('#baseline23 svg')
 click('#journal23');route('portfolio','[data-remove23]');assert 'First observation' in p.inner_text('#stage20')
 with p.expect_download() as dl:click('#export23')
 assert 'First observation' in dl.value.path().read_text()
 click('.missionGrid23 .primary');p.wait_for_selector('#pn0')
 click('[data-op="level/0"]');p.fill('#guess20','-42');click('[data-op=check]');click('[data-op=load]')
 answer=p.locator('#meters20 strong').first.inner_text().split()[0]
 p.fill('#guess20',answer);click('[data-op=check]')
 assert 'Guided' in p.inner_text('#feedback20')
 assert not p.evaluate('localStorage.getItem("mv14.mastery23")')
 click('[data-op=fresh]')
 val=p.evaluate("""()=>{let a=document.querySelector('#quiz20 p').innerText.split(' · ').map(x=>parseFloat(x.split(' = ')[1]));return a[0]*a[1]/4}""")
 assert val!=float(answer)
 p.fill('#guess20',str(val));click('[data-op=check]');assert 'Independent check passed' in p.inner_text('#feedback20')
 route('roadmap','.review23');click('.review23 button');p.wait_for_selector('#quiz20')
 click('[data-op="level/2"]');p.fill('#guess20','1');p.fill('#explain20','My calculation')
 click('[data-op=check]');assert 'Choose' in p.inner_text('#feedback20')
 p.select_option('#direction23','0');click('[data-op=check]');assert 'direction' in p.inner_text('#feedback20')
 click('[data-op=tutor]');p.wait_for_selector('.coach23');p.keyboard.press('Escape')
 print("PASS draft recovery, pinned 3D comparison, portfolio, assistance, recall and coach")
 route('missions','.missionGrid23');shot('design23');click('.missionGrid23 .primary')
 p.fill('#pn2','10');p.press('#pn2','Enter');click('#checkDesign23')
 assert 'passed' in p.inner_text('#result23')
 route('circuit-lab','#board22')
 assert p.locator('[data-pin]').first.bounding_box()['width']>=24
 click('#pinPad23 summary');assert p.locator('[data-socket]').count()==20
 click('[data-tool22=probe]');click('[data-socket=H]');click('[data-socket=M]');assert '8 V' in p.inner_text('#meterV22')
 for lang in range(4):
  p.evaluate('i=>localStorage.setItem("mv14.locale",String(i))',lang);p.reload();p.wait_for_selector('#lesson23')
  click('#lesson23 summary');p.select_option('#source23','9');p.fill('#closed23','۳۰');p.fill('#open23','22,5')
  click('#verify23');assert len(p.inner_text('#feedback23'))>55,p.inner_text('#feedback23')
  with p.expect_download() as dl:click('#printLesson23')
  assert '22.5' in dl.value.path().read_text()
  if lang==1:shot('urdu23')
 p.evaluate('localStorage.setItem("mv14.locale","0")');p.reload()
 click('.calcTop')
 click('[data-key="mode:Calculus"]');p.fill('#cExpr','cos(3200*pi*x)');p.fill('#cLower','0');p.fill('#cUpper','1');click('[data-key="run"]')
 assert abs(float(p.inner_text('#cResult').splitlines()[0]))<1e-6,p.inner_text('#cResult')
 click('[data-key="mode:Matrix"]');p.select_option('#cDimension',label='3 × 3')
 for i in range(3):
  for j in range(3):p.fill('#cA'+str(i)+str(j),str([100000000,1,1][i] if i==j else 0))
 click('[data-key="run"]');assert float(p.inner_text('#cResult').splitlines()[0])==100000000
 p.keyboard.press('Escape')
 print('PASS design, pins, four language lesson exports and calculator UI')
 route('account','#file20')
 with p.expect_download() as dl:click('[data-campus=backup]')
 data=dl.value.path().read_bytes()
 assert json.loads(data)['data']['drafts23']['beam']['items']['0-0']['text']=='4,7\n6,22'
 p.evaluate('localStorage.removeItem("mv14.portfolio23")')
 p.once('dialog',lambda d:d.accept())
 p.set_input_files('#file20',{'name':'backup.json','mimeType':'application/json','buffer':data})
 p.wait_for_function('!!localStorage.getItem("mv14.portfolio23")')
 p.wait_for_selector('#user20')
 print("PASS V23 backup and restore")
 sign('alice23','register');route('beam','#reflection20');assert p.input_value('#reflection20')==""
 p.fill('#reflection20','Alice private')
 route('classroom','#which20');p.select_option('#which20','circuit-lab');click('[data-campus=create]')
 p.wait_for_selector('.assignment20 code');code=p.locator('.assignment20 code').first.inner_text()
 logout();sign('bob23','register');route('beam','#reflection20');assert p.input_value('#reflection20')==''
 route('classroom','#which20');p.fill('#code20',code);click('[data-campus=join]');p.fill('#answer20','30');p.fill('#reason20','12 / 400 in amperes')
 click('#task20 [data-do]');p.wait_for_selector('#board22');assert '30 mA' in p.inner_text('#meterI22')
 route('classroom','[data-campus=resumeTask]');click('[data-campus=resumeTask]');assert p.input_value('#answer20')=='30'
 click('[data-campus=submit]');p.wait_for_function("document.querySelector('#status20').innerText.includes('Correct')")
 logout();sign('alice23','login');route('beam','#reflection20');assert p.input_value('#reflection20')=='Alice private'
 logout()
 p.once('dialog',lambda d:d.accept());click('[data-campus=temporary]');p.wait_for_selector('.tag23')
 route('beam','#reflection20');p.fill('#reflection20','Disposable')
 route('account','[data-campus=temporary]');p.once('dialog',lambda d:d.accept());click('[data-campus=temporary]');p.wait_for_selector('#user20')
 p.wait_for_function('!sessionStorage.getItem("mv23.shared")')
 assert not p.evaluate('JSON.stringify(sessionStorage).includes("Disposable")')
 assert not errors,errors
 print("PASS account isolation, disposable sessions, circuit publishing, resume and submit")
 standalone=b.new_page()
 requests=[]
 standalone.on('pageerror',lambda e:errors.append(str(e)))
 standalone.on('request',lambda r:requests.append(r.url))
 standalone.context.set_offline(True)
 standalone.set_content((ROOT/'MathVerse-v24-Offline.html').read_text(encoding='utf-8'))
 standalone.wait_for_selector('#hero20')
 standalone.locator('.dash23 .quick23').first.click()
 standalone.wait_for_selector('.missionGrid23')
 assert not requests and not errors,(requests,errors)
 assert standalone.locator('.missionGrid23 article').count()==8
 print("PASS single-file boot and navigation with zero network requests")
 b.close()
if __name__=='__main__':
 with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
  po=port();site='http://127.0.0.1:'+str(po)+'/'
  server=subprocess.Popen(['node','server.cjs'],cwd=ROOT,env={**os.environ,'MV_DB':tmp+'/test.db','PORT':str(po),'HOST':'127.0.0.1','OPENAI_API_KEY':''})
  try:
   for _ in range(50):
    try:urllib.request.urlopen(site,timeout=2).close();break
    except OSError:time.sleep(.1)
   run(pw,site)
  finally:server.terminate();server.wait(timeout=10)
