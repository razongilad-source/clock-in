import base64, re, glob, sys, os
root = '/home/claude'
web = f'{root}/build/web'
js = open(glob.glob(f'{web}/_expo/static/js/web/*.js')[0], encoding='utf-8').read()
for f in ['400Regular', '500Medium', '700Bold', '900Black']:
    ttf = f'{root}/clockin/node_modules/@expo-google-fonts/rubik/{f}/Rubik_{f}.ttf'
    uri = 'data:font/ttf;base64,' + base64.b64encode(open(ttf, 'rb').read()).decode()
    js, n = re.subn(r'/assets/node_modules/@expo-google-fonts/rubik/%s/Rubik_%s\.[a-f0-9]+\.ttf' % (f, f), uri, js)
    assert n >= 1, f
frl = f'{root}/clockin/node_modules/@expo-google-fonts/frank-ruhl-libre/500Medium/FrankRuhlLibre_500Medium.ttf'
js, n = re.subn(r'/assets/node_modules/@expo-google-fonts/frank-ruhl-libre/500Medium/FrankRuhlLibre_500Medium\.[a-f0-9]+\.ttf',
    'data:font/ttf;base64,' + base64.b64encode(open(frl, 'rb').read()).decode(), js)
assert n >= 1, 'frank'
js = js.replace('</script', '<\\/script')
head = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Clock In</title>
<meta name="claude:search" content="A bold, playful work time clock. Tap one big 3D button to log clock-in and clock-out, track several jobs with their own hourly rates and daily breaks, and see a calendar with the pay earned each day. Bright yellow, violet, mint and coral with thick outlines. Similar to a shift tracker or timesheet app.">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Clock In">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="theme-color" content="#FFC933" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#17113F" media="(prefers-color-scheme: dark)">
<meta name="color-scheme" content="light dark">
<style>
html,body{height:100%;margin:0;background:#FFC933}
html.dk,html.dk body{background:#17113F}
body{overflow:hidden;-webkit-tap-highlight-color:transparent}
#root{display:flex;height:100%;max-width:440px;margin:0 auto;opacity:0;transition:opacity .5s ease .08s}
html.ready #root{opacity:1}
#splash{position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;background:#FFC933;transition:opacity .45s ease .15s}
html.dk #splash{background:#17113F}
#splash.out{opacity:0;pointer-events:none}
.sp-clock{width:176px;height:176px;border-radius:50%;background:#2B1B6E;border:6px solid #2B1B6E;box-shadow:0 12px 0 #150B3F;position:relative;
  transition:transform .5s cubic-bezier(.2,.8,.2,1),opacity .4s ease;animation:sp-in .55s cubic-bezier(.2,1.4,.4,1) both}
html.dk .sp-clock{background:#3B2B9A;border-color:#07041A;box-shadow:0 12px 0 #1A1060}
#splash.out .sp-clock{transform:scale(1.18);opacity:0}
.sp-clock i{position:absolute;left:50%;top:50%;display:block;border-radius:6px;transform-origin:50% 100%}
.sp-t{width:4px;height:10px;margin:-80px 0 0 -2px;background:rgba(237,231,255,.45);transform-origin:50% 80px !important}
.sp-t.big{width:6px;height:16px;margin:-80px 0 0 -3px;background:#FFC933}
.sp-m{width:8px;height:66px;margin:-66px 0 0 -4px;background:#FFC933;animation:sp-spin 1.6s linear infinite}
.sp-h{width:10px;height:42px;margin:-42px 0 0 -5px;background:#19D3A2;animation:sp-spin 19.2s linear infinite;rotate:-60deg}
.sp-c{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#fff;border:4px solid #2B1B6E;box-sizing:border-box}
@keyframes sp-spin{to{transform:rotate(360deg)}}
@keyframes sp-in{from{transform:scale(.6);opacity:0}}
@media (prefers-reduced-motion: reduce){.sp-m{animation-duration:6s}.sp-clock{animation:none}}
</style>
<script>
// Pick the saved appearance before anything paints, and hand iOS a start-up picture of the same clock.
(function(){
  var dark=matchMedia('(prefers-color-scheme: dark)').matches;
  try{var t=(JSON.parse(localStorage.getItem('settings.v1')||'{}')||{}).theme;if(t==='dark')dark=true;else if(t==='light')dark=false;}catch(e){}
  if(dark)document.documentElement.className='dk';
  try{
    var w=screen.width,h=screen.height,r=devicePixelRatio||1,c=document.createElement('canvas');
    c.width=w*r;c.height=h*r;var x=c.getContext('2d');x.scale(r,r);
    x.fillStyle=dark?'#17113F':'#FFC933';x.fillRect(0,0,w,h);
    var cx=w/2,cy=h/2,R=94;
    x.fillStyle=dark?'#1A1060':'#150B3F';x.beginPath();x.arc(cx,cy+12,R,0,7);x.fill();
    x.fillStyle=dark?'#07041A':'#2B1B6E';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
    x.fillStyle=dark?'#3B2B9A':'#2B1B6E';x.beginPath();x.arc(cx,cy,R-6,0,7);x.fill();
    for(var i=0;i<12;i++){var big=i%3===0;x.save();x.translate(cx,cy);x.rotate(i*Math.PI/6);x.fillStyle=big?'#FFC933':'rgba(237,231,255,.45)';
      x.fillRect(big?-3:-2,-80,big?6:4,big?16:10);x.restore();}
    function hand(a,len,wd,col){x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle=col;x.beginPath();x.moveTo(-wd/2,0);x.lineTo(-wd/2,-len+wd/2);x.arc(0,-len+wd/2,wd/2,Math.PI,0);x.lineTo(wd/2,0);x.fill();x.restore();}
    hand(-Math.PI/3,42,10,'#19D3A2');hand(0,66,8,'#FFC933');
    x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,9,0,7);x.fill();x.lineWidth=4;x.strokeStyle='#2B1B6E';x.beginPath();x.arc(cx,cy,7,0,7);x.stroke();
    var l=document.createElement('link');l.rel='apple-touch-startup-image';l.href=c.toDataURL('image/png');document.head.appendChild(l);
  }catch(e){}
})();
</script>
</head>
<body>
<div id="splash" aria-label="Loading"><div class="sp-clock">
<i class="sp-t big" style="transform:rotate(0deg)"></i><i class="sp-t" style="transform:rotate(30deg)"></i><i class="sp-t" style="transform:rotate(60deg)"></i>
<i class="sp-t big" style="transform:rotate(90deg)"></i><i class="sp-t" style="transform:rotate(120deg)"></i><i class="sp-t" style="transform:rotate(150deg)"></i>
<i class="sp-t big" style="transform:rotate(180deg)"></i><i class="sp-t" style="transform:rotate(210deg)"></i><i class="sp-t" style="transform:rotate(240deg)"></i>
<i class="sp-t big" style="transform:rotate(270deg)"></i><i class="sp-t" style="transform:rotate(300deg)"></i><i class="sp-t" style="transform:rotate(330deg)"></i>
<i class="sp-h"></i><i class="sp-m"></i><span class="sp-c"></span></div></div>
<div id="root"></div>
<script id="app-js" type="text/plain">
'''
tail = '''</script>
<script>
// The splash paints first; the app starts a frame later. When the app has drawn, it calls __clockReady:
// the clock grows and fades, and the app fades in underneath on the same color.
(function(){
  var t0=Date.now(),done=false,sp=document.getElementById('splash');
  // A short shower of dollar bills as the app appears.
  function bills(){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var box=document.createElement('div'); box.style.cssText='position:fixed;inset:0;z-index:100;pointer-events:none;overflow:hidden';
    var W=innerWidth,H=innerHeight,svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 60" width="84" height="42"><rect x="2" y="2" width="116" height="56" rx="7" fill="#3CC47C" stroke="#1D6B43" stroke-width="4"/><rect x="11" y="10" width="98" height="40" rx="4" fill="none" stroke="#C9F5DD" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="60" cy="30" r="15" fill="#C9F5DD" stroke="#1D6B43" stroke-width="3"/><text x="60" y="38" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="22" fill="#1D6B43">$</text><circle cx="20" cy="30" r="4" fill="#1D6B43"/><circle cx="100" cy="30" r="4" fill="#1D6B43"/></svg>';
    for(var i=0;i<16;i++){
      var b=document.createElement('div'); b.innerHTML=svg; b.style.cssText='position:absolute;left:0;top:0;will-change:transform;filter:drop-shadow(0 4px 0 rgba(43,27,110,.35))';
      var x0=Math.random()*(W-60)-10,drift=(Math.random()-.5)*120,r0=Math.random()*360-180,spin=(Math.random()<.5?-1:1)*(160+Math.random()*260),sc=.75+Math.random()*.5,sway=24+Math.random()*30;
      var k=[];for(var j=0;j<=6;j++){var p=j/6;k.push({offset:p,transform:'translate('+(x0+drift*p+Math.sin(p*Math.PI*2+i)*sway)+'px,'+(-70+(H+140)*p)+'px) rotate('+(r0+spin*p)+'deg) rotateX('+(Math.sin(p*Math.PI*3+i)*55)+'deg) scale('+sc+')'});}
      b.animate(k,{duration:1050+Math.random()*450,delay:Math.random()*380,easing:'cubic-bezier(.35,.05,.6,1)',fill:'both'});
      box.appendChild(b);
    }
    document.body.appendChild(box); setTimeout(function(){ box.remove(); },2400);
  }
  function hide(){ if(done)return; done=true; document.documentElement.classList.add('ready'); sp.classList.add('out'); bills();
    setTimeout(function(){ if(sp.parentNode)sp.parentNode.removeChild(sp); },900); }
  window.__clockReady=function(){ setTimeout(hide, Math.max(0, 1000-(Date.now()-t0))); };
  setTimeout(hide, 12000);
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ setTimeout(function(){
    var s=document.createElement('script'); s.textContent=document.getElementById('app-js').textContent; document.body.appendChild(s);
  },0); }); });
})();
</script>
</body>
</html>
'''
# Security: a strict Content-Security-Policy. Scripts run only from this site or when they are exactly the inline
# scripts built here (by hash); the page may talk only to itself and the two exchange-rate services, so even
# injected code could not send the data anywhere else. No plugins, no base-tag tricks, no form posts.
import hashlib
html = head + js + '\n' + tail
def h(t): return "'sha256-" + base64.b64encode(hashlib.sha256(t.encode('utf-8')).digest()).decode() + "'"
hashes = [h(m) for m in re.findall(r'<script>(.*?)</script>', html, re.S)]
app = html.split('<script id="app-js" type="text/plain">', 1)[1].split('</script>', 1)[0]
hashes.append(h(app))
csp = ("default-src 'self'; script-src 'self' 'wasm-unsafe-eval' " + ' '.join(hashes) + "; style-src 'self' 'unsafe-inline'; "
       "img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' data: blob:; "
       "connect-src 'self' blob: data: https://api.frankfurter.dev https://open.er-api.com; worker-src 'self' blob:; "
       "manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'")
meta = '<meta http-equiv="Content-Security-Policy" content="' + csp + '">\n<meta name="referrer" content="no-referrer">\n'
html = html.replace('<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + meta, 1)
assert 'Content-Security-Policy' in html
open(sys.argv[1], 'w', encoding='utf-8').write(html)
print(os.path.getsize(sys.argv[1]) / 1e6, 'MB')
