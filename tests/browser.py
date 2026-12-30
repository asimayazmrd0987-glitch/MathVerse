"""Optional browser smoke test. Requires Python Playwright and Chromium."""
from pathlib import Path
import subprocess,tempfile,time,shutil,os,socket,threading,functools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
def port():
 with socket.socket() as s:
  s.bind(('127.0.0.1',0))
  return s.getsockname()[1]
def run(p,site,server,tmp):
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox','--disable-gpu'])
 ctx=browser.new_context(viewport={'width':1366,'height':850},accept_downloads=True)
 page=ctx.new_page()
 errors=[]
 page.set_default_timeout(60000)
 page.on('pageerror',lambda e:(errors.append(e),print('ERROR',e.stack)))
 def route(k,selector):
  page.goto(site+'#'+k,wait_until='domcontentloaded')
  page.wait_for_selector(selector,state='attached')
 def key(x): page.locator('[data-key="'+x+'"]').click()
 def click(x):page.locator(x).first.click()
 def result():return page.locator('#cResult').inner_text()
 def calc(x):
  page.locator('#cExpr').fill(x);key('run');return result()
 def change(x,v):
  page.locator(x).fill(v);page.locator(x).press('Enter')
 page.goto(site);page.wait_for_selector('#hero20');assert page.locator('.dept20').count()==8
 click('#top [data-do=search]')
 links=page.evaluate("""()=>[...document.querySelectorAll('#results14 [data-do]')].map(btn=>btn.dataset.do.slice(3))""")
 assert len(set(links))==211,len(set(links))
 page.keyboard.press('Escape')
 new=[k for k in links if k=='courses' or k.startswith(('topic-','course-'))]
 assert len(new)==64
 old=[k for k in links if k not in new and k not in page.evaluate('Engineering.labs.map(l=>l.id)')+['missions','portfolio','circuit-lab','subnets','account','classroom','roadmap','sheets','departments']]
 assert len(old)==106
 # Use the app's own hash event handler for every original route.
 for i in range(0,len(old),15):
  failures=page.evaluate("""ids=>{let failures=[];for(const id of ids){
    history.replaceState(null,'','#'+id);window.dispatchEvent(new HashChangeEvent('hashchange'));
    const label=document.querySelector('#top strong')?.textContent;
    const work=document.querySelector('#work');
    if(!label||(!work.hidden&&(!work.innerHTML||work.innerText.includes('Check your input'))))failures.push([id,label])
  }return failures}""",old[i:i+15])
  assert not failures,failures
 print('PASS 106 original screens including 101 subject entries')
 route('departments','#hero20')
 click('[data-op="choose/1"]');page.wait_for_selector('#stage20 [data-do="go:gears"]')
 route('roadmap','.path20');route('sheets','.formula20')
 routes=page.evaluate('Engineering.labs.map(l=>l.id)')
 for lab in routes:
  page.evaluate("k=>location.hash=k",lab)
  page.wait_for_function("k=>document.querySelector('#scene20 svg')?.getAttribute('aria-label')===Engineering.byId[k].title+' model'",arg=lab)
  page.evaluate("""()=>{let e=document.getElementById('pr0');e.value=e.max;e.dispatchEvent(new Event('input',{bubbles:true}))}""")
  assert 'NaN' not in page.locator('#meters20').inner_text(),lab
 print('PASS all 32 labs and slider event')
 route('beam','#pn0');page.wait_for_function("document.title.includes('Beam bending')")
 change('#pn0','6');assert '1500' in page.locator('#meters20').inner_text()
 click('[data-op=record]');assert '1500' in page.locator('#record20').inner_text()
 page.locator('#reflection20').fill('Beam trial')
 with page.expect_download() as dl: click('[data-op=report]')
 assert 'Beam trial' in dl.value.path().read_text()
 click('[data-op="level/0"]');click('[data-op=check]');assert 'number' in page.locator('#feedback20').inner_text()
 value=page.evaluate("""()=>{const s=document.querySelector('#quiz20 p').textContent.split(' · ');return parseFloat(s[0].split(' = ')[1])*parseFloat(s[1].split(' = ')[1])/4}""")
 page.locator('#guess20').fill(str(value/1000)+' kN·m');click('[data-op=check]')
 assert 'Correct' in page.locator('#feedback20').inner_text(),page.locator('#feedback20').inner_text()
 print('PASS reports and grading')
 route('studio','#expr14');page.wait_for_selector('#viz14')
 click('.calcTop')
 assert calc('1e-3')=='0.001'
 assert calc('1 kΩ × 1 µF')=='1 ms'
 key('mode:Scientific');key('angle');assert calc('sin(30)')=='0.5'
 key('mode:Matrix');page.select_option('#cDimension',label='3 × 3');key('run');assert result()=='4',result()
 key('mode:Units');key('run');assert 'km' in result(),result()
 key('mode:Engineering');assert '4i' in calc('3+4i')
 key('mode:Calculus');assert calc('x^3+5').splitlines()[0]=='14',result()
 key('close');print('PASS calculator modes')
 page.set_viewport_size({'width':390,'height':844})
 page.locator('#expr14').fill('x^3+5');click('[data-do=keyboard]');key('cat:Calculus');key('∫')
 page.wait_for_selector('[data-v=eq0]');assert page.input_value('[data-v=eq0]')=='x^3+5',page.input_value('[data-v=eq0]')
 page.select_option('[data-v=op]','1')
 page.locator('[data-v=eq1]').focus();page.locator('[data-v=eq1]').press('End');click('[data-do=keyboard]');key('cat:Scientific');key('π')
 assert 'π' in page.input_value('[data-v=eq1]');assert page.input_value('#expr14')==''
 key('commit')
 page.select_option('[data-v=op]','0');change('[data-v=eq0]','x')
 change('[type=number][data-v=hix]','20');assert '200' in page.locator('.metrics14').inner_text()
 print('PASS mobile keyboard transfer, active field and typed bounds')
 route('account','#locale20')
 page.wait_for_selector('#user20');page.fill('#user20','student_20');page.fill('#pass20','test-account-20');page.check('#copyGuest23');click('[data-campus=register]')
 page.wait_for_selector('[data-campus=push]')
 page.once('dialog',lambda d:d.accept());click('[data-campus=push]');page.wait_for_function("document.body.innerText.includes('Server version 1')")
 with page.expect_download() as dl:click('[data-campus=backup]')
 assert 'Beam trial' in dl.value.path().read_text()
 route('classroom','#which20');page.wait_for_selector('[data-campus=csv]');page.select_option('#which20','beam')
 click('[data-campus=create]');page.wait_for_selector('.assignment20 code')
 page.fill('#code20',page.locator('.assignment20 code').first.inner_text());click('[data-campus=join]')
 page.fill('#answer20','1000');page.fill('#reason20','force times span divided by 4');click('[data-campus=submit]')
 page.wait_for_function("document.querySelector('#status20').textContent.includes('Correct')")
 print('PASS account, manual sync, backups, class publishing and submission')
 route('account','#locale20')
 page.select_option('#locale20','1')
 page.wait_for_function('document.querySelector("#rail").dir==="rtl"')
 page.wait_for_function('document.querySelector("#rail").textContent.includes("انجینئرنگ")')
 page.select_option('#locale20','0')
 page.wait_for_function('document.querySelector("#rail").dir!=="rtl"')
 print('PASS Urdu switch and RTL navigation')
 route('studio','#viz14');page.evaluate('''()=>{Storage.prototype.setItem=()=>{throw new DOMException('Full','QuotaExceededError')}}''')
 page.once('dialog',lambda d:d.accept('Storage test'));click('#top [data-do=save]');assert 'unavailable' in page.locator('#message').inner_text()
 page.evaluate('navigator.serviceWorker.ready.then(s=>s.active.state)');page.wait_for_timeout(400)
 route('data','#csv14')
 def shared(d):
  if d.type=="confirm":d.dismiss();return
  assert '%22csv%22' not in d.default_value;d.dismiss()
 page.on('dialog',shared);click('#top [data-do=share]');page.remove_listener('dialog',shared)
 print('PASS failed storage and CSV privacy')
 server.terminate();server.wait(timeout=15)
 for routeId,sel in [('data','#csv14'),('studio','#expr14'),('arm','#scene20')]:
  page.evaluate('id=>location.hash=id',routeId);page.wait_for_selector(sel,state='attached');page.reload(wait_until='domcontentloaded');page.wait_for_selector(sel,state='attached')
 print('PASS offline reload of 3 deep links after server shutdown')
 single=Path(tmp)/'edition.html'
 subprocess.run(['node','tools/offline.cjs',str(single)],check=True,cwd=ROOT)
 http=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=tmp))
 threading.Thread(target=http.serve_forever,daemon=True).start()
 page.goto('http://127.0.0.1:'+str(http.server_port)+'/edition.html')
 page.wait_for_selector('#hero20');http.shutdown();http.server_close()
 click('.calcTop');assert calc('3^3')=='27'
 print('PASS standalone edition on isolated origin with server stopped')
 assert not errors,errors
 browser.close()
if __name__=='__main__':
 with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
  po=port()
  server=subprocess.Popen(['node','server.cjs'],cwd=ROOT,env={**os.environ,'MV_DB':tmp+'/test.db','PORT':str(po),'HOST':'127.0.0.1','OPENAI_API_KEY':''})
  try:run(pw,'http://127.0.0.1:'+str(po)+'/',server,tmp)
  finally:
   if server.poll() is None:server.terminate();server.wait(timeout=10)
