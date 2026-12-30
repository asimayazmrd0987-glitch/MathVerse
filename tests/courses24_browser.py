"""Run after building the offline page. Exercises real hash routing, not a mock app."""
from browser import ROOT,Handler,ThreadingHTTPServer,functools,threading,os,shutil,sync_playwright
def run():
    http=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(ROOT/'docs')))
    threading.Thread(target=http.serve_forever,daemon=True).start()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox','--disable-gpu'])
        p=b.new_page(viewport={'width':360,'height':800},accept_downloads=True,is_mobile=True,has_touch=True)
        p.set_default_timeout(7000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(e.stack))
        p.goto('http://127.0.0.1:'+str(http.server_port))
        p.click('.intro24 button')
        p.wait_for_selector('.courseCard24')
        assert p.locator('.courseCard24').count()==9
        p.select_option('#level24','MS')
        assert p.locator('.row24').count()==18
        p.fill('#search24','attention')
        assert p.locator('.row24').count()==1
        p.click('.row24')
        p.wait_for_selector('#slider24')
        p.fill('#note24','<b>check the dimension</b>')
        p.click('#star24')
        p.fill('#value24','1/0');p.click('#check24')
        assert 'finite' in p.inner_text('#result24')
        p.fill('#value24','0');p.click('#check24')
        assert 'low' in p.inner_text('#result24')
        p.click('#steps24 summary')
        p.wait_for_function("document.querySelector('#result24').textContent.includes('Guided')")
        p.reload()
        p.wait_for_selector('#note24')
        assert p.input_value('#note24')=='<b>check the dimension</b>'
        p.fill('#value24','0.924');p.click('#check24')
        assert 'guidance' in p.inner_text('#result24')
        p.click('#fresh24');p.fill('#value24','0.989');p.click('#check24')
        assert 'Passed' in p.inner_text('#result24')
        p.click('.crumb24 button:last-child')
        p.wait_for_selector('#sheet24')
        for id in ['#sheet24','#key24']:
            with p.expect_download() as dl:p.click(id)
            content=dl.value.path().read_text()
            assert 'Select a deployment threshold' in content and (('Costs are 140' in content)==(id=='#key24'))
        p.click('.case24 summary')
        assert p.locator('.case24 li').count()==3
        p.select_option('#mode24','star')
        assert p.locator('.row24').count()==1
        assert p.evaluate("Campus20.backup().data.course24['topic-attention'].status")=='passed'
        print('PASS MS filters, guidance across reload, grading, notes, bookmarks, backups and worksheets')
        p.set_viewport_size({'width':320,'height':650})
        failures=p.evaluate("""()=>{
            const fails=[], all=Curriculum24.topics;
            const go=id=>{history.replaceState(null,'','#'+id);dispatchEvent(new HashChangeEvent('hashchange'))};
            function check(id){
              let root=document.querySelector('#courses24'),work=document.querySelector('#work');
              if(!root||work.scrollWidth>work.clientWidth+2||root.scrollWidth>root.clientWidth+2||/undefined|NaN/.test(root.innerText))fails.push([id,work.scrollWidth,work.clientWidth]);
            }
            go('courses');check('courses');
            for (const c of Curriculum24.courses){
              const id='course-'+c.key;go(id);check(id);
              if(document.querySelectorAll('.row24').length!==6)fails.push(id);
            }
            for(const t of all){
              go(t.id);check(t.id);
              const slider=document.querySelector('#slider24');
              slider.value='8';slider.dispatchEvent(new Event('input'));
              if(document.querySelector('#chart24 svg').getBoundingClientRect().height<55||!document.querySelector('#example24').textContent.includes(String(+t.run(8).toFixed(6))))fails.push(t.id);
              if(!document.querySelector('#courses24 [data-do="go:'+t.lab+'"]'))fails.push(t.lab);
              for(const x of document.querySelectorAll('#courses24 details'))x.open=true;
              check(t.id);
            }
            return fails}""")
        assert not failures,failures
        print('PASS 64 routes at 320px and 54 interactive charts and related lab links')
        p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
        p.wait_for_function('!!navigator.serviceWorker.controller')
        http.shutdown();http.server_close()
        p.reload();p.wait_for_selector('#question24')
        print('PASS offline course reload')
        q=b.new_page();q.on('pageerror',lambda e:errors.append(e.stack))
        q.context.set_offline(True)
        q.set_content((ROOT/'MathVerse-v24-Offline.html').read_text())
        q.click('.intro24 button')
        q.click('.courseCard24')
        q.click('.row24')
        q.fill('#value24','10');q.click('#check24')
        assert 'Passed' in q.inner_text('#result24')
        assert not errors,errors
        print('PASS standalone practice without network')
        b.close()
if __name__=='__main__':run()
