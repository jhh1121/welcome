/* 홈 첫 화면: 자동차 영상이 휴대폰 화면 속으로 들어가고 블랙박스가 나타남 (13.5초 반복) */
(()=>{
const hero=document.querySelector('#hero');
const $=s=>hero.querySelector(s),video=$('.drive-video'),copy=$('.hero-copy'),pc=$('.vx5000-copy'),h2=pc.querySelector('h2'),pp=pc.querySelector('p:last-child'),aw=$('.vx5000-award-badge');
hero.classList.add('hx-on');hero.append(aw);
const hx=document.createElement('div');hx.className='hx';hero.prepend(hx);
const mk=(tag,c,src)=>{const e=document.createElement(tag);e.className=c;if(src){e.src=src;e.alt=''}return e};
const light=mk('div','hx-light');const phone=mk('img','hx-phone','./public/hero-phone.webp'),cam=mk('img','hx-cam','./public/hero-dashcam.webp');cam.alt='아이나비 VX5000 블랙박스';hx.append(light,phone,video,cam);
video.play().catch(()=>{});
const c01=x=>Math.min(1,Math.max(0,x)),pr=(t,a,b)=>c01((t-a)/(b-a)),mix=(a,b,e)=>a+(b-a)*e;
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3),sm=x=>x*x*(3-2*x);
const set=(e,o,y)=>{e.style.setProperty('opacity',o.toFixed(3),'important');e.style.setProperty('visibility',o>0?'visible':'hidden','important');if(y!=null)e.style.setProperty('transform',`translate3d(0,${y.toFixed(2)}px,0)`,'important')};
function quad(w,h,q){ // (0,0)(w,0)(w,h)(0,h) -> q
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,d=dx1*dy2-dx2*dy1;
  const g=(dx3*dy2-dx2*dy3)/d,k=(dx1*dy3-dx3*dy1)/d;
  return `matrix3d(${[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+k*x3)/h,(y3-y0+k*y3)/h,0,k/h,0,0,1,0,x0,y0,0,1].map(n=>n.toFixed(8)).join()})`}
const Q=[[1036.5,214],[1440.5,199],[1440.5,468],[1036.5,474]],PC=[1238.5,339];
const T=13.5;let vw,vh,s,x0,y0,mob;
function size(){vw=hero.clientWidth;vh=hero.clientHeight;mob=vw<=760;const nar=innerWidth<=900,home=nar?hero:pc;if(aw.parentNode!==home)nar?hero.append(aw):pc.insertBefore(aw,pp);const w=mob?vw*.94:Math.min(820,vw*.62,vh*.7*1513/1024);s=w/1513;x0=(mob?vw*.5:vw*.67)-w/2;y0=(mob?vh*.42:vh*.49)-w*1024/1513/2}
size();new ResizeObserver(size).observe(hero);
function text(t,a){set(h2,out(pr(t,a,a+.9)),22*(1-out(pr(t,a,a+.9))));set(pp,out(pr(t,a+.5,a+1.4)),16*(1-out(pr(t,a+.5,a+1.4))));set(aw,out(pr(t,a+1,a+1.9))*(1-sm(pr(t,T-.8,T-.05))),16*(1-out(pr(t,a+1,a+1.9))));set(pc,t<a?0:1-sm(pr(t,T-.8,T-.05)),0)}
function render(t){
  const end=1-sm(pr(t,T-.8,T-.05)),fin=sm(pr(t,0,.9));
  hx.style.opacity=Math.min(end,fin);
  const L=(o)=>{const r=(mob?1.7*vw:.98*vw)/1000;light.style.transform=`translate3d(${(mob?.5:.62)*vw-500*r}px,${(mob?.42:.47)*vh-500*r}px,0) scale(${r})`;light.style.opacity=o};
  const drift=1+.022*pr(t,7.2,T);
    const e=io(pr(t,4.5,7.5)),k0=1.12*Math.max(vw/(400*s),vh/(260*s)),k=Math.exp(mix(Math.log(k0),0,e))*drift;
    const cx=mix(vw/2,x0+PC[0]*s,e),cy=mix(vh/2,y0+PC[1]*s,e),z=k*s;
    phone.style.transform=`translate3d(${cx-PC[0]*z}px,${cy-PC[1]*z}px,0) scale(${z})`;
    const flat=[[1035,206],[1442,206],[1442,471],[1035,471]];
    const w=Math.round(407*s*k0),h=Math.round(265*s*k0);if(video._w!==w+h){video._w=w+h;video.style.setProperty('width',w+'px','important');video.style.setProperty('height',h+'px','important')}
    video.style.setProperty('transform',quad(w,h,Q.map((q,i)=>[cx+(mix(flat[i][0],q[0],e)-PC[0])*z,cy+(mix(flat[i][1],q[1],e)-PC[1])*z])),'important');
    const c=out(pr(t,6.3,8.1)),cz=s*drift*mix(1.1,1,c),ox=x0+PC[0]*s,oy=y0+PC[1]*s;
    cam.style.transform=`translate3d(${ox-PC[0]*cz-(1-c)*vw*.09}px,${oy-PC[1]*cz+(1-c)*vh*.03}px,0) scale(${cz})`;cam.style.opacity=sm(pr(t,6.3,7.4));
    L(sm(pr(t,6.4,8.2)));
    set(copy,sm(pr(t,.4,1.3))*(1-sm(pr(t,4,4.7))),16*(1-out(pr(t,.4,1.5))));text(t,7.7);
}
let t0=performance.now(),last=-1;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){render(3);set(copy,1,0)}
else (function f(n){const t=((n-t0)/1000)%T;if(t<last)video.currentTime=0;last=t;if(scrollY<vh&&!document.querySelector('#page.open'))render(Math.max(0,t));requestAnimationFrame(f)})(t0);
})();
