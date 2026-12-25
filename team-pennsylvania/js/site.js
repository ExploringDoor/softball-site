(function(){
'use strict';
var D=window.TPA,P={},$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}).replace('(Cal U)','(Cal\u00a0U)')};
var q=new URLSearchParams(location.search),page=document.body.dataset.page;
var AGES=['10U','11U','12U','13U','14U','15U','16U','18U'];
var TEAM={},PL={},PLT={};D.teams.forEach(function(t){TEAM[t.id]=t});D.players.forEach(function(p){PL[p.id]=p;PLT[p.t]=1});
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var NAV=[['Teams','teams.html'],['Players','players.html'],['Commits','commits.html'],['Schedule','schedule.html'],['Our events','events.html'],['Tryouts','tryouts.html'],['About','about.html'],['News','news.html'],['Photos','photos.html'],['Sponsors','sponsors.html'],['Contact','contact.html']];
var FB='https://www.facebook.com/Teampennsylvania',IG='https://www.instagram.com/teampafastpitch/',X='https://x.com/teampafastpitch';

/* ---------- dates ---------- */
function dt(s){var a=s.split('-');return new Date(+a[0],a[1]-1,+a[2])}
function span(e){var a=dt(e.s),b=dt(e.e),m=MON[a.getMonth()]+' '+a.getDate();if(e.s===e.e)return m;return a.getMonth()===b.getMonth()?m+'-'+b.getDate():m+' to '+MON[b.getMonth()]+' '+b.getDate()}
var today=new Date();today.setHours(0,0,0,0);
function coming(e){return dt(e.e)>=today}

/* ---------- the keystone tile, drawn to the club logo's own proportions ---------- */
function plate(big,top,bot){var L=String(big).length,fs=L>3?27:L>2?33:46;
  return '<svg viewBox="0 0 100 100" aria-hidden="true">'+(top?'<text x="50" y="23" font-size="11.5">'+esc(top)+'</text>':'')+'<text x="50" y="'+(L>2?63:67)+'" font-size="'+fs+'">'+esc(big)+'</text>'+(bot?'<text x="50" y="87" font-size="10.5">'+esc(bot)+'</text>':'')+'</svg>'}
function key(inner){return '<span class="kf"><span><span>'+inner+'</span></span></span>'}
function face(p,big){if(!p.i)return key(plate(p.j,p.p?p.p.split('/')[0]:'',p.y||''));
  return key('<img src="img/p/'+p.id+(big?'':'-s')+'.webp" alt="'+esc(p.n)+'" width="'+(big?640:240)+'" height="'+(big?640:240)+'"'+(big?'':' loading="lazy"')+'>')}
function ptile(p){return '<a class="kt" href="player.html?p='+p.id+'">'+face(p)+'<b>'+esc(p.n)+'</b><small>#'+p.j+(p.y?', '+p.y:'')+(p.p?'<br>'+esc(p.p):'')+(p.c?'<br>'+esc(p.c):'')+'</small></a>'}

/* ---------- the arch: eight age groups, four a side, the club keystone at the crown ---------- */
var CX=187.5,CY=223,R=184,r=116,HALF=15.2,STEP=(90-HALF)/4;
function pt(rad,a){var t=a*Math.PI/180;return (CX+rad*Math.sin(t)).toFixed(1)+' '+(CY-rad*Math.cos(t)).toFixed(1)}
function wedge(a0,a1,ro,ri,g){var o=Math.asin(g/ro)*180/Math.PI,i=Math.asin(g/ri)*180/Math.PI;
  return 'M'+pt(ro,a0+o)+'A'+ro+' '+ro+' 0 0 1 '+pt(ro,a1-o)+'L'+pt(ri,a1-i)+'A'+ri+' '+ri+' 0 0 0 '+pt(ri,a0+i)+'Z'}
function arch(o){
  var h=o.photo?398:o.h,s='<svg class="arch" viewBox="0 0 375 '+h+'" role="group" aria-label="Pick an age group">';
  if(o.photo)s+='<defs><clipPath id="door"><path d="M'+(CX-r)+' '+h+'V'+CY+'A'+r+' '+r+' 0 0 1 '+(CX+r)+' '+CY+'V'+h+'Z"/></clipPath></defs><image href="'+o.photo+'" x="'+(CX-r)+'" y="'+(CY-r)+'" width="'+2*r+'" height="'+(h-CY+r)+'" preserveAspectRatio="xMidYMin slice" clip-path="url(#door)"><title>'+esc(o.alt)+'</title></image>';
  AGES.forEach(function(a,i){
    var a0=i<4?-90+i*STEP:HALF+(i-4)*STEP,a1=a0+STEP,c=pt((R+r)/2,(a0+a1)/2).split(' '),w=wedge(a0,a1,R,r,1.6);
    s+='<path class="sh" transform="translate(0 3)" d="'+w+'"/><a href="teams.html#a'+a+'" data-age="'+a+'" aria-label="'+a+' teams"><path class="f'+(i%3===1?' b':'')+'" d="'+w+'"/><path class="ln" d="'+wedge(a0,a1,R-5,r+5,6.4)+'"/><text x="'+c[0]+'" y="'+(+c[1]+1)+'">'+a+'</text></a>'});
  if(o.photo){
    var J=[['Players','players.html'],['Commits','commits.html'],['Schedule','schedule.html'],['Tryouts','tryouts.html'],['Events','events.html'],['Photos','photos.html']],ch=(h-CY)/3,w=R-r;
    J.forEach(function(j,i){var x=i<3?CX-R:CX+r,y=CY+(i%3)*ch;
      s+='<a class="jb" href="'+j[1]+'"><rect class="f'+(i%2?' b':'')+'" x="'+(x+0.2)+'" y="'+(y+1.6).toFixed(1)+'" width="'+(w-0.4)+'" height="'+(ch-3.2).toFixed(1)+'"/><rect class="ln" x="'+(x+4)+'" y="'+(y+5.4).toFixed(1)+'" width="'+(w-8)+'" height="'+(ch-10.8).toFixed(1)+'"/><text x="'+(x+w/2)+'" y="'+(y+ch/2+0.5).toFixed(1)+'">'+j[0]+'</text></a>'})}
  if(!o.photo)s+='<text class="arch-age" x="'+CX+'" y="'+(CY-38)+'"></text>';
  return s+'<image href="img/logo.webp" x="'+(CX-53)+'" y="'+(CY-216)+'" width="106" height="106"><title>Team PA, established 2009</title></image></svg>'}
function archPick(root,fn,start){
  function set(a){$$('a[data-age]',root).forEach(function(e){var on=e.dataset.age===a;e.classList.toggle('on',on);e.setAttribute('aria-pressed',on)});var c=$('svg.arch .arch-age',root);if(c)c.textContent=a;fn(a)}
  $$('a[data-age]',root).forEach(function(e){e.setAttribute('role','button');
    e.addEventListener('click',function(v){v.preventDefault();set(e.dataset.age)});
    e.addEventListener('keydown',function(v){if(v.key===' '){v.preventDefault();set(e.dataset.age)}})});
  set(start);return set}
function tlink(t){return 'team.html?t='+t.id}
function ofAge(a){return D.teams.filter(function(t){return t.age===a})}
function hc(t){return (t.coaches||[]).filter(function(c){return /Head|^Coach$/.test(c[1])}).map(function(c){return c[0]}).join(' and ')}

/* ---------- a flat arch: cut stones leaning on a key. Page menus and photo lintels both use it ---------- */
/* a stone is [label, tag, attributes, second line] */
function flat(L,K,o){o=o||{};var n=L.length,l=Math.ceil(n/2),kw=o.k||7,s='<div class="flat'+(o.c?' '+o.c:'')+'"'+(o.l?' role="group" aria-label="'+o.l+'"':'')+'>';
  function sp(x){return x<=0?0:x>=100?100:50+(x-50)*1.07}
  function poly(b0,b1,d,g){var t0=sp(b0),t1=sp(b1),a=d+(b0<=0?0:g),b=d+(b1>=100?0:g),c=function(v,p){return 'calc('+v.toFixed(2)+'% '+(p<0?'- ':'+ ')+Math.abs(p).toFixed(1)+'px)'},y=d+'px';
    return 'polygon('+c(t0,a)+' '+y+','+c(t1,-b)+' '+y+','+c(b1,-b)+' calc(100% - '+y+'),'+c(b0,a)+' calc(100% - '+y+'))'}
  function stone(x,b0,b1,k){var t=x[1]||'span',m=((b0+b1)/2+(sp(b0)+sp(b1))/2)/2;return '<'+t+' class="st'+(k?' key':'')+'" '+(x[2]||'')+' style="clip-path:'+poly(b0,b1,0,1)+'"><i style="clip-path:'+poly(b0,b1,4,1)+'"></i><i class="f" style="clip-path:'+poly(b0,b1,5,1)+'"></i><b style="left:'+m.toFixed(2)+'%">'+x[0]+(x[3]?'<small>'+x[3]+'</small>':'')+'</b></'+t+'>'}
  L.forEach(function(x,i){var w=(50-kw)/(i<l?l:n-l);s+=i<l?stone(x,i*w,(i+1)*w):stone(x,50+kw+(i-l)*w,50+kw+(i-l+1)*w)});
  return s+stone(K,50-kw,50+kw,1)+'</div>'}
/* a photo set in the wall, with where and when cut into the lintel */
function win(src,w,h,alt,cut,cap,now){return '<figure class="win">'+flat([[esc(cut[0])],[esc(cut[2])]],[esc(cut[1])],{k:10.5,c:'lin'})+'<div class="jm"><img src="'+src+'" width="'+w+'" height="'+h+'"'+(now?'':' loading="lazy"')+' alt="'+esc(alt)+'"></div>'+(cap?'<figcaption>'+cap+'</figcaption>':'')+'</figure>'}
/* the whole club on one long strip */
function frieze(b){return '<div class="pan" tabindex="0" role="img" aria-label="Team PA players in red, together on the turf at Team PA Day 2026"><img src="img/club-frieze.webp" width="3072" height="392" alt=""></div><div class="pancap"><span>Team PA Day, August 2026</span><button class="hb" id="fy">'+b+'</button></div>'}
function friezeOn(m){var pan=$('.pan',m),pi=$('img',pan),go=box([PIC[1]]),b=$('#fy',m);function mid(){pan.scrollLeft=(pan.scrollWidth-pan.clientWidth)*0.42}
  if(pi.complete)mid();else pi.addEventListener('load',mid);b.addEventListener('click',function(){go(0,b)});pi.addEventListener('click',function(){go(0,b)})}
/* a team as an arch: one stone per player with her number, and a gap for every open spot */
function gapArch(t,photo,alt,open){
  var ps=D.players.filter(function(p){return p.t===t.id}),H=416,w=R-r,jh=(H-CY)/2,st=(90-HALF)/5,k=0,s='<svg class="arch gaps" viewBox="0 0 375 '+H+'" role="group" aria-label="'+esc(t.name)+', one stone for each player"><defs><clipPath id="door2"><path d="M'+(CX-r)+' '+H+'V'+CY+'A'+r+' '+r+' 0 0 1 '+(CX+r)+' '+CY+'V'+H+'Z"/></clipPath></defs><image href="'+photo+'" x="'+(CX-r)+'" y="'+(CY-r)+'" width="'+2*r+'" height="'+(H-CY+r)+'" preserveAspectRatio="xMidYMin slice" clip-path="url(#door2)"><title>'+esc(alt)+'</title></image>';
  function bx(x0,y0,z){return 'M'+(x0+z)+' '+(y0+1.6+z).toFixed(1)+'H'+(x0+w-z)+'V'+(y0+jh-1.6-z).toFixed(1)+'H'+(x0+z)+'Z'}
  for(var i=0;i<14;i++){var d,ln,hl,x,y;
    if(i<2||i>11){var x0=i<2?CX-R:CX+r,y0=CY+(i===1||i===12?0:jh);d=bx(x0,y0,0.2);ln=bx(x0,y0,5);hl=bx(x0,y0,2);x=x0+w/2;y=(y0+jh/2).toFixed(1)}
    else{var j=i-2,a0=j<5?-90+j*st:HALF+(j-5)*st,c=pt((R+r)/2,a0+st/2).split(' ');d=wedge(a0,a0+st,R,r,1.6);ln=wedge(a0,a0+st,R-5,r+5,6.4);hl=wedge(a0,a0+st,R-1.5,r+1.5,3);x=+c[0];y=+c[1]+1}
    if(open[i]){var o=open[i];s+='<a class="gap" href="tryouts.html?team='+t.id+'&amp;pos='+encodeURIComponent(o[1])+'" aria-label="Open spot, '+o[1].toLowerCase()+'"><path class="hole" d="'+hl+'"/><text x="'+x+'" y="'+y+'">'+o[0]+'</text></a>'}
    else{var p=ps[k++];if(!p)continue;s+='<path class="sh" transform="translate(0 3)" d="'+d+'"/><a href="player.html?p='+p.id+'" aria-label="'+esc(p.n)+', number '+p.j+'"><title>'+esc(p.n)+'</title><path class="f'+(i%3===1?' b':'')+'" d="'+d+'"/><path class="ln" d="'+ln+'"/><text x="'+x+'" y="'+y+'">'+p.j+'</text></a>'}}
  /* crown: the club keystone shape with the age on it */
  var Q=[[5.5,0],[94.5,0],[90.6,15.2],[100,15.2],[77.7,100],[22.3,100],[0,15.2],[9.4,15.2]];
  function ks(z,f){return '<polygon fill="'+f+'" points="'+Q.map(function(v){return (CX-z/2+v[0]*z/100).toFixed(1)+','+(CY-163-z/2+v[1]*z/100).toFixed(1)}).join(' ')+'"/>'}
  return s+ks(106,'#e2233d')+ks(101,'#fff')+ks(92,'#e2233d')+'<text class="cr" x="'+CX+'" y="'+(CY-165)+'">'+t.age+'</text></svg>'}

/* ---------- photos, big: wide ones open tall and slide sideways ---------- */
var LB;
function box(L){
  if(!LB){LB=document.createElement('div');LB.className='lb';LB.setAttribute('role','dialog');LB.setAttribute('aria-modal','true');LB.setAttribute('aria-label','Photo');
    LB.innerHTML='<div class="lt"><span></span><button class="hb" data-g="x">Close</button></div><div class="v"><img src="img/logo.webp" alt=""></div><div class="lf"><button class="hb" data-g="-1">Back</button><p></p><button class="hb" data-g="1">Next</button></div>';document.body.appendChild(LB);
    LB.addEventListener('click',function(e){var g=e.target.closest('[data-g]');if(g){if(g.dataset.g==='x')LB.off();else LB.go(+g.dataset.g)}else if(e.target.tagName==='IMG')LB.big(!LB.classList.contains('big'));else if(e.target.className==='v')LB.off()});
    addEventListener('keydown',function(e){if(!LB.classList.contains('on'))return;if(e.key==='Escape')LB.off();if(e.key==='ArrowRight')LB.go(1);if(e.key==='ArrowLeft')LB.go(-1);
      if(e.key==='Tab'){var b=$$('button',LB).filter(function(x){return x.offsetParent}),f=e.shiftKey?b[0]:b[b.length-1];if(document.activeElement===f){e.preventDefault();(e.shiftKey?b[b.length-1]:b[0]).focus()}}})}
  return function(i,from){var v=$('.v',LB),im=$('img',LB);
    LB.big=function(on){LB.classList.toggle('big',on);v.scrollLeft=(v.scrollWidth-v.clientWidth)/2;v.scrollTop=0};
    LB.off=function(){LB.classList.remove('on');document.documentElement.classList.remove('lk');if(from)from.focus()};
    LB.go=function(d){i=(i+d+L.length)%L.length;var p=L[i],wide=p[2]/p[3]>2;LB.classList.toggle('wide',wide);LB.classList.toggle('tall',p[3]>p[2]);im.onload=function(){LB.big(LB.classList.contains('big'))};im.src=p[0];im.width=p[2];im.height=p[3];im.alt=p[1];$('p',LB).textContent=p[1];$('.lt span',LB).textContent=wide?'Slide it sideways':'';LB.big(wide)};
    LB.classList.add('on');LB.classList.toggle('one',L.length<2);document.documentElement.classList.add('lk');LB.go(0);$('[data-g=x]',LB).focus()}}

/* ---------- schedule ---------- */
function allEvents(){var M={},L=[];
  D.teams.forEach(function(t){(t.sched||[]).forEach(function(e){var k=e.s+e.e+e.n;if(!M[k]){M[k]={s:e.s,e:e.e,n:e.n,w:e.w,t:[]};L.push(M[k])}M[k].t.push(t)})});
  return L.sort(function(a,b){return a.s<b.s?-1:a.s>b.s?1:b.t.length-a.t.length})}
function evRow(e,noteams){return '<div class="ev"><div class="d'+(e.s.slice(5,7)===e.e.slice(5,7)?' o':'')+'">'+span(e)+'<span>'+e.s.slice(0,4)+'</span></div><div><b>'+esc(e.n)+'</b><span class="mute small">'+esc(e.w||'')+'</span>'+(noteams?'':'<div class="t">'+e.t.map(function(t){return '<a href="team.html?t='+t.id+'">'+esc(t.name)+'</a>'}).join(' ')+'</div>')+'</div></div>'}

/* ---------- the wall: one stone per player ---------- */
var WN=D.wall.reduce(function(n,y){return n+y[1].length},0);
function per(){var d=innerWidth>=940;return Math.max(7,Math.floor((Math.min(document.documentElement.clientWidth,1120)-36-(d?64:44)-26-20-(d?27:12))/(d?54:25)))}
function bricks(sel){var n0=per();
  return '<div class="wallbox">'+D.wall.slice().reverse().map(function(y){
    var s='',n=y[1].length,k=0,row=0;
    while(k<n){var m=Math.min(n0,n-k);s+='<span class="ro">'+new Array(m+1).join('<i></i>')+'</span>';k+=m;row++}
    return '<a class="cls'+(sel===y[0]?' on':'')+'" href="commits.html?class='+y[0]+'" data-y="'+y[0]+'" aria-label="'+(y[0]==='18U'?'On our 18U teams now':'Class of '+y[0])+', '+n+' players"><em>'+y[0]+'</em><span class="bk">'+s+'</span><span class="n">'+n+'</span></a>'}).join('')+'</div>'}
function nameStone(x,y){var p=x[2]&&PL[x[2]],h=(p&&p.i?face(p):'')+'<span><b>'+esc(x[0])+'</b><small>'+esc(x[1].join(', then '))+(y?', '+(y==='18U'?'on an 18U team now':y):'')+'</small></span>';
  return p?'<a class="nm" href="player.html?p='+p.id+'">'+h+'</a>':'<div class="nm">'+h+'</div>'}

/* turn the phone and the courses are laid again to fit */
function relay(fn){var n=per();addEventListener('resize',function(){if(per()!==n){n=per();var w=$('.wallbox'),on=$('.cls.on');w.outerHTML=bricks(on&&on.dataset.y);if(fn)fn()}})}

/* ---------- forms: samples, nothing leaves the page ---------- */
function wire(root,msg,ok){$$('form',root).forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();if(ok&&!ok(f))return;
  var d=document.createElement('div');d.className='done';d.tabIndex=-1;d.innerHTML='<h3>Got it.</h3><p style="margin:0">'+msg(f)+' This is a sample site, so nothing was sent.</p>';f.replaceWith(d);d.focus();d.scrollIntoView({block:'center'})})})}
function fld(l,n,t,x){return '<label class="fld"><span>'+l+'</span><input name="'+n+'" type="'+(t||'text')+'" '+(x||'required')+'></label>'}
function head(h,p,more){return '<section class="ph"><div class="w"><h1>'+h+'</h1>'+(p?'<p>'+p+'</p>':'')+(more||'')+'</div></section><div class="sock"></div>'}

/* ================= pages ================= */
P.home=function(m){
  var next=allEvents().filter(coming).slice(0,5),three=['hall-18u-1','hall-18u-11','hall-18u-12'].map(function(i){return PL[i]});
  m.innerHTML='<section class="hero"><div class="fr"></div><div class="fn"></div><div class="g"><div class="ar">'+arch({photo:'img/hero-pitcher.webp',alt:'A Team PA pitcher at the top of her windup'})+'</div>'+
  '<div class="plinth"><div class="t1"><h1>Team Pennsylvania Fastpitch</h1><p class="say">Girls travel softball, 10U to 18U, with teams from the Pittsburgh area to Allentown. Tap a stone in the arch to see its teams.</p></div><div class="t2"><div class="pk" id="pk" aria-live="polite"></div></div></div></div></section>'+
  '<section aria-label="The whole club">'+frieze('Find yourself')+'</section>'+
  '<section class="sec"><div class="w two mid"><div><h2>Three more picked a college this month</h2><p style="margin-bottom:0">All three play for Hall 18U National. The club posted the news between December 14 and December 20.</p></div><div class="kgrid k3">'+three.map(function(p){return '<a class="kt" href="player.html?p='+p.id+'">'+face(p,1)+'<b>'+esc(p.n)+'</b><small>'+esc(p.c)+'<br>'+p.y+', '+p.p+'</small></a>'}).join('')+'</div></div></section>'+
  '<section class="sec on-red"><div class="w"><h2>Every stone here is a Team PA player with a college</h2><p class="lede">'+WN+' of them so far. The class of 2014 is at the bottom and the newest are on top. Tap a row to read the names.</p>'+bricks()+'<p style="margin:22px 0 0"><a class="bt wh" href="commits.html">Search the wall</a></p></div></section>'+
  '<section class="sec on-stone"><div class="w two mid">'+win('img/hall-larcinese-14u-ticket.webp',1226,832,'Hall/Larcinese 14U National holding their Alliance Fastpitch Championship Series ticket',['Richmond, VA','AFCS','Sept 2026'],'Hall/Larcinese 14U National with the ticket')+'<div><h2>All three National teams earned their AFCS ticket</h2><p style="margin-top:12px">That is a place in the Alliance Fastpitch Championship Series. Hall 18U, Hall 16U and Hall/Larcinese 14U each got theirs the first weekend out, September 12 and 13 in Richmond, Virginia.</p><div class="kgrid k3 nat">'+['hall-18u','hall-16u','hall-larcinese-14u'].map(function(i){var t=TEAM[i];return '<a class="kt" href="team.html?t='+i+'">'+key(plate(t.age,'AFCS',''))+'<b>'+esc(t.short.replace(' National',''))+'</b><small>'+t.size+' players</small></a>'}).join('')+'</div><p style="margin:20px 0 0"><a class="tl" href="news.html">More club news</a></p></div></div></section>'+
  '<section class="sec on-navy"><div class="w two mid ga"><div><h2>Three gaps in this arch</h2><p style="margin-top:12px">Every number is a girl on Hall 16U National now. The gaps are what the club is still looking for: a pitcher, an infielder who has played third, and a catcher. It plans to add two or three players, all 2028 to 2030 grads.</p><p>In its December 1 post the club says more than 150 schools watched this team over the fall.</p><p style="margin:18px 0 0"><a class="bt" href="tryouts.html?team=hall-16u">Ask about a spot</a></p></div><div class="gw">'+gapArch(TEAM['hall-16u'],'img/pitcher-release.webp','A Team PA pitcher letting go of a pitch, with an infielder set behind her',{4:['P','Pitcher'],8:['3B','Third base'],12:['C','Catcher']})+'<p class="small mute">Tap a gap to ask about it, or a number to meet the player.</p></div></div></section>'+
  '<section class="sec"><div class="w"><h2>Next on the calendar</h2><div style="margin-top:14px">'+next.map(function(e){return evRow(e)}).join('')+'</div><p style="margin:20px 0 0"><a class="tl" href="schedule.html">Full schedule</a></p></div></section>'+
  '<section class="sec on-stone" style="padding:34px 0"><div class="w"><h3 style="margin-bottom:14px">Thank you to our sponsors and partners</h3>'+sponsors(8)+'<p style="margin:16px 0 0"><a class="tl" href="sponsors.html">All sponsors</a></p></div></section>';
  archPick(m,function(a){$('#pk').innerHTML='<b>'+a+'</b>'+ofAge(a).map(function(t){return '<a href="'+tlink(t)+'">'+esc(t.short)+'</a>'}).join('')},'18U');
  var hd=$('.hd');function sc(){hd.classList.toggle('past',scrollY>90)}addEventListener('scroll',sc,{passive:true});sc();
  friezeOn(m);relay()};

/* logos: teampennsylvania.org/sponsors-partners/ */
var SP=[['kpow','K-POW Nutrition','https://kpowsupplements.com/'],['range','Range Resources','https://www.rangeresources.com/'],['rambo','Jeff Rambo Contracting','https://jefframbocontracting.com/'],['delgross','DelGross Services LLC','https://www.facebook.com/profile.php?id=100063462867312'],['summit','Summit Outdoor Services LLC','https://www.summitoutdoorservices.org/'],['family','Family Ties Home Care','https://familytieshc.com/'],['clay','Architectural Clay Products','https://www.facebook.com/ArchitecturalClayProducts'],['statefarm','State Farm Agency','https://www.sfgibsonia.com/'],['allstate','David Bates Allstate','https://agents.allstate.com/david-bates-monessen-pa.html'],['sqairz','SQAIRZ','https://www.sqairz.com/TEAMPA28149'],['wilson','Wilson',''],['evoshield','EvoShield',''],['slugger','Louisville Slugger',''],['demarini','DeMarini',''],['atec','ATEC','']];
function sponsors(n){return '<div class="sp">'+SP.slice(0,n||99).map(function(s){var i='<img src="img/s/'+s[0]+'.webp" alt="'+esc(s[1])+'" loading="lazy">';return s[2]?'<a href="'+esc(s[2])+'" rel="noopener">'+i+'</a>':'<div>'+i+'</div>'}).join('')+'</div>'}

P.teams=function(m){
  m.innerHTML=head('Teams','All 22 teams for 2026 to 2027. Tap an age.',flat(AGES.map(function(a){return [a,'a','href="#a'+a+'" aria-label="'+a+' teams"']}),['PA'],{k:4.7,c:'t8',l:'Age groups'}))+'<section class="sec" style="padding-top:14px"><div class="w">'+AGES.slice().reverse().map(function(a){var L=ofAge(a);
    return '<div class="agerow" id="a'+a+'"><div>'+key(plate(a,'TEAM PA',L.length>1?L.length+' teams':'1 team'))+'</div><div class="tst">'+L.map(function(t){return nearTile(t)}).join('')+'</div></div>'}).join('')+'</div></section>';
  if(location.hash){var e=document.getElementById(location.hash.slice(1));if(e)e.scrollIntoView()}};

var CP={};D.coachPhotos.forEach(function(s){CP[s]=1});
function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function ctile(n,role){var s=slug(n),ini=n.split(' ').map(function(x){return x[0]}).join('');
  return '<div class="kt">'+key(CP[s]?'<img src="img/c/'+s+'.webp" alt="'+esc(n)+'" loading="lazy" width="320" height="320">':plate(ini,'COACH',''))+'<b>'+esc(n)+'</b><small>'+esc(role)+'</small></div>'}

P.team=function(m){
  var t=TEAM[q.get('t')]||TEAM['hall-18u'];document.title=t.name+' | Team Pennsylvania Fastpitch';
  var ps=D.players.filter(function(p){return p.t===t.id}),up=(t.sched||[]).filter(coming),past=(t.sched||[]).filter(function(e){return !coming(e)});
  var ros=ps.map(ptile).join('')+(t.roster||[]).map(function(x){return '<div class="kt">'+key(plate(x[0],x[3]?x[3].split('/')[0]:'',x[2]))+'<b>'+esc(x[1])+'</b><small>#'+x[0]+(x[3]?'<br>'+esc(x[3]):'')+'</small></div>'}).join('');
  var com=ps.filter(function(p){return p.c}).length,pic={'hall-18u':['img/hall-18u-ticket.webp',1226,834,'Hall 18U National with their AFCS ticket',['Richmond, VA','AFCS','Sept 2026']],'hall-larcinese-14u':['img/hall-larcinese-14u-trophy.webp',1226,832,'Hall/Larcinese 14U National at home plate, with a trophy in front',['Richmond, VA','14U','Sept 2026']]}[t.id];
  var near=D.teams.filter(function(o){return o!==t&&o.age===t.age});if(!near.length)near=D.teams.filter(function(o){return Math.abs(AGES.indexOf(o.age)-AGES.indexOf(t.age))===1});
  m.innerHTML='<section class="ph"><div class="w tm">'+key(plate(t.age,'TEAM PA',t.size?t.size+' players':''))+'<div><h1'+(/[A-Za-z]{11}/.test(t.name)?' class="long"':'')+'>'+esc(t.name).replace('/','/<wbr>')+'</h1><p>'+(t.coaches?esc(hc(t)):(ofAge(t.age).length>1?'One of our '+t.age+' teams':'Our '+t.age+' team')+' for 2026 to 2027')+(t.base?'. Based in '+t.base:'')+'</p></div></div></section><div class="sock"></div>'+(!t.coaches?askTeam(t,near):
  '<section class="sec"><div class="w"><h2>'+(com===t.size?'All '+com+' players have picked a college':com>1?com+' of these '+t.size+' players have picked a college':'Roster')+'</h2>'+(t.asof?'<p class="mute">Roster as last posted by the club, '+t.asof+'.</p>':'')+'<div class="kgrid">'+ros+'</div>'+(ps.length?'<p style="margin:26px 0 0"><a class="bt nv" href="players.html?t='+t.id+'">For college coaches</a></p>':'')+'</div></section>'+
  (pic?'<section class="on-navy"><div class="w" style="padding-top:26px;padding-bottom:26px">'+win(pic[0],pic[1],pic[2],pic[3],pic[4],pic[3])+'</div></section>':'')+
  (up.length||past.length?'<section class="sec on-stone"><div class="w"><h2>Schedule</h2><div style="margin-top:12px">'+up.concat(past).map(function(e){return evRow(e,1)}).join('')+'</div></div></section>':'')+
  '<section class="sec"><div class="w two"><div><h2>Coaches</h2><div class="kgrid k3">'+t.coaches.map(function(c){return ctile(c[0],c[1])}).join('')+'</div></div><div><h2>'+(near[0].age===t.age?'Other '+t.age+' teams':'Teams close in age')+'</h2><div class="tst" style="margin-top:20px">'+near.map(nearTile).join('')+'</div></div></div></section>');
  if(!t.coaches)wire(m,function(f){return 'Your question about '+esc(t.name)+' is in, '+esc(f.par.value)+'.'})};
function nearTile(o){return '<a class="ts" href="'+tlink(o)+'"><b>'+esc(o.name)+'</b><small>'+(o.coaches?esc(hc(o)):'Ask about this team')+(o.base?', based in '+o.base:'')+'</small></a>'}
/* five teams are on the club's Aug 16 flyer but have no roster of their own on the club's site */
function askTeam(t,near){return '<section class="sec"><div class="w two"><div><h2>Ask about '+esc(t.name).replace('/','/<wbr>')+'</h2><form style="margin-top:18px">'+fld('Player first name','pn')+gyField(t.age)+fld('Parent name','par')+fld('Parent email','em','email')+'<button class="bt">Send it to the club</button><p class="sample" style="margin:14px 0 0">Sample form.</p></form><p style="margin:22px 0 0">Rather call? Richele Hall is at <a class="tl" href="tel:4012437822">401-243-7822</a>.</p></div><div><h2>'+(near[0].age===t.age?'Other '+t.age+' teams':'Teams close in age')+'</h2><div class="tst" style="margin-top:20px">'+near.map(nearTile).join('')+'</div></div></div></section>'}
/* the example year in a form is the most common grad year on that age group's rosters */
function gradYear(a){var n={},b='';function add(y){if(y)n[y]=(n[y]||0)+1}D.players.forEach(function(p){if(TEAM[p.t].age===a)add(p.y)});ofAge(a).forEach(function(t){(t.roster||[]).forEach(function(x){add(x[2])})});Object.keys(n).forEach(function(y){if(!b||n[y]>n[b])b=y});return b||String(+gradYear(AGES[AGES.indexOf(a)+1])+1)}
function gyField(a){return fld('Graduation year','gy','text','inputmode="numeric" pattern="20[0-9][0-9]" placeholder="'+gradYear(a)+'" required')}

/* ---------- players board ---------- */
var KEY='tpa_list',mem=[];
function list(){try{return (JSON.parse(localStorage.getItem(KEY))||[]).filter(function(i){return PL[i]})}catch(e){return mem}}
function save(l){mem=l;try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}}
var POS=[['Any position',''],['Pitcher','P,RHP,LHP'],['Catcher','C'],['First base','1B'],['Second base','2B,MIF'],['Shortstop','SS,MIF'],['Third base','3B'],['Outfield','OF,CF,RF'],['Utility','UTL']];
P.players=function(m){
  var S={y:'',pos:'',open:false,t:PLT[q.get('t')]?q.get('t'):'',only:false},N=D.players.length;
  m.innerHTML=head('Players','Every 15U, 16U and 18U roster in one place, for college coaches. Filter it, save the ones you like, then copy your list. Start with a class.','<div id="yy">'+flat(['2027','2028','2029','2030'].map(function(y){return [y,'button','data-y="'+y+'"']}),['All','button','data-y=""'],{k:9,l:'Class'})+'</div>')+
  '<section class="sec" style="padding-top:20px"><div class="w">'+
  '<div class="pair"><label class="fld"><select id="pos" aria-label="Position">'+POS.map(function(p){return '<option value="'+p[1]+'">'+p[0]+'</option>'}).join('')+'</select></label><label class="fld"><select id="tm" aria-label="Team"><option value="">Any team</option>'+D.teams.filter(function(t){return PLT[t.id]}).map(function(t){return '<option value="'+t.id+'"'+(S.t===t.id?' selected':'')+'>'+esc(t.name)+'</option>'}).join('')+'</select></label></div>'+
  '<div class="chips"><button class="ch" id="op" aria-pressed="false">No college listed yet</button></div><p id="ct" class="mute" style="margin:12px 0 8px" aria-live="polite"></p><div id="ls"></div><div class="bar" id="br" hidden><span id="bn"></span><button class="hb" id="only"></button></div></div></section>';
  function draw(){
    var L=list(),ps=D.players.filter(function(p){return(!S.y||p.y===S.y)&&(!S.t||p.t===S.t)&&(!S.open||!p.c)&&(!S.pos||p.p&&p.p.split('/').some(function(x){return S.pos.split(',').indexOf(x)>-1}))&&(!S.only||L.indexOf(p.id)>-1)});
    $$('#yy .st').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.y===S.y)});$('#op').setAttribute('aria-pressed',S.open);
    $('#ct').textContent=S.only?'Your saved list':ps.length===N?N+' players':ps.length+' of '+N+' players';
    $('#ls').innerHTML=ps.map(function(p){var on=L.indexOf(p.id)>-1;return '<div class="pl"><a href="player.html?p='+p.id+'" tabindex="-1" aria-hidden="true">'+face(p)+'</a><a class="nmx" href="player.html?p='+p.id+'"><b>'+esc(p.n)+'</b><span>#'+p.j+(p.y?', class of '+p.y:'')+(p.p?', '+esc(p.p):'')+'</span><span>'+esc(TEAM[p.t].name)+(p.h?', '+esc(p.h):'')+'</span>'+(p.c?'<span class="cm">'+esc(p.c)+'</span>':'')+'</a><button class="sv" data-id="'+p.id+'" aria-pressed="'+on+'" aria-label="Save '+esc(p.n)+'">'+(on?'Saved':'Save')+'</button></div>'}).join('')||'<p>No player on the current rosters fits all of that. Try one fewer filter.</p>';
    $('#br').hidden=!L.length;$('#bn').textContent=L.length+(L.length===1?' player saved':' players saved');$('#only').textContent=S.only?'Copy list':'View list'}
  $('#yy').addEventListener('click',function(e){var b=e.target.closest('[data-y]');if(b){S.y=b.dataset.y;S.only=false;draw()}});
  $('#pos').addEventListener('change',function(e){S.pos=e.target.value;S.only=false;draw()});
  $('#tm').addEventListener('change',function(e){S.t=e.target.value;S.only=false;draw()});
  $('#op').addEventListener('click',function(){S.open=!S.open;S.only=false;draw()});
  $('#ls').addEventListener('click',function(e){var b=e.target.closest('.sv');if(!b)return;var L=list(),i=L.indexOf(b.dataset.id);if(i>-1)L.splice(i,1);else L.push(b.dataset.id);save(L);if(!L.length)S.only=false;draw()});
  $('#only').addEventListener('click',function(){
    if(!S.only){S={y:'',pos:'',open:false,t:'',only:true};$('#pos').value='';$('#tm').value='';draw();scrollTo(0,0);return}
    var b=this,t=list().map(function(i){var p=PL[i];return p.n+', #'+p.j+', '+[p.y,p.p,TEAM[p.t].name,p.c||''].filter(Boolean).join(', ')}).join('\n');
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Copied'},function(){window.print()})});
  draw()};

P.player=function(m){
  var p=PL[q.get('p')]||PL['hall-18u-3'],t=TEAM[p.t],mates=D.players.filter(function(x){return x.t===p.t}),i=mates.indexOf(p),nx=mates[(i+1)%mates.length],pv=mates[(i-1+mates.length)%mates.length];
  document.title=p.n+' | Team Pennsylvania Fastpitch';
  var f=[['Team','<a href="team.html?t='+t.id+'">'+esc(t.name)+'</a>'],['Number','#'+p.j]];
  if(p.y)f.push(['Class',p.y]);if(p.p)f.push(['Position',esc(p.p)]);if(p.h)f.push(['School',esc(p.h)]);if(p.c)f.push(['College',esc(p.c)]);
  var sc=t.sched||[];sc=sc.filter(coming).concat(sc.filter(function(e){return !coming(e)}).reverse());
  m.innerHTML='<section class="ph split"><div class="w pp">'+face(p,1)+'<div><h1>'+esc(p.n)+'</h1><p>'+(p.c?'Headed to '+esc(p.c)+'.':[p.p,p.y?'class of '+p.y:'',t.name].filter(Boolean).map(esc).join(', ')+'.')+'</p></div></div></section><div class="sock"></div>'+
  '<section class="sec"><div class="w two"><div><ul class="fx">'+f.map(function(x){return '<li><span>'+x[0]+'</span>'+x[1]+'</li>'}).join('')+'</ul><p style="margin:18px 0 0"><button class="bt" id="sv"></button></p><p style="margin:18px 0 0">College coaches can reach Richele Hall, who runs recruiting for the club, at <a class="tl" href="tel:4012437822">401-243-7822</a>.</p></div>'+
  '<div>'+(sc.length?'<h2>'+(coming(sc[0])?'Where to see '+esc(t.name):'Where '+esc(t.name)+' played this fall')+'</h2><div style="margin-top:10px">'+sc.map(function(e){return evRow(e,1)}).join('')+'</div>':'')+'</div></div></section>'+
  '<section class="on-stone"><div class="w pn"><a href="player.html?p='+pv.id+'"><small>Back</small>'+esc(pv.n)+'</a><a href="player.html?p='+nx.id+'"><small>Next</small>'+esc(nx.n)+'</a></div></section>';
  function b(){$('#sv').textContent=list().indexOf(p.id)>-1?'Saved to your list':'Save to my list'}b();
  $('#sv').addEventListener('click',function(){var L=list(),k=L.indexOf(p.id);if(k>-1)L.splice(k,1);else L.push(p.id);save(L);b()})};

P.commits=function(m){
  var Y=q.get('class')||'2027',cc={};
  D.wall.forEach(function(y){y[1].forEach(function(x){x[1].forEach(function(c){(cc[c]=cc[c]||[]).push(x)})})});
  var top=Object.keys(cc).sort(function(a,b){return cc[b].length-cc[a].length||(a<b?-1:1)}),many=top.filter(function(c){return cc[c].length>2});
  m.innerHTML='<section class="ph" style="padding-bottom:30px"><div class="w"><h1>The wall</h1><p>'+WN+' Team PA players and the colleges they chose, class of 2014 to class of 2028. Tap a class, or type a name or a college.</p><input class="srch" id="sr" type="search" placeholder="Try Robert Morris, or a last name" aria-label="Search the wall" style="margin-top:16px"><div class="rl" id="rl" hidden><span aria-live="polite"></span><button class="hb">See the names</button></div>'+bricks(Y)+'</div></section><div class="sock"></div>'+
  '<section class="sec on-stone" id="nl" style="scroll-margin-top:70px"><div class="w"><h2 id="nh" aria-live="polite"></h2><p id="np" class="mute" hidden>Their team pages give the college but not the class year.</p><div class="names" id="ns"></div></div></section>'+
  '<section class="sec"><div class="w"><h2>Where they went</h2><p>'+top.length+' colleges so far. These have had three or more Team PA players. Tap one to see who.</p><div class="chips" id="cl">'+many.map(function(c){return '<button class="ch" data-c="'+esc(c)+'">'+esc(c)+'<i>'+cc[c].length+'</i></button>'}).join('')+'</div><p class="small mute" style="margin:18px 0 0">Counted from the club\'s own list, team pages and posts. A player who transferred counts at each school. The classes of 2027 and 2028 are still in high school and have committed.</p></div></section>'+
  '<section class="sec on-navy"><div class="w two mid"><div><h2>It starts in ninth grade</h2><p style="margin-top:12px">Once a player reaches 9th grade the whole club works from one recruiting plan: Zoom sessions, question and answer panels, and introductions to college coaches up and down the East Coast, mostly in the Northeast. Richele Hall, the club president, coordinates it.</p><p style="margin:18px 0 0"><a class="bt" href="players.html">See who is on the board now</a></p></div>'+win('img/mental.webp',1024,683,'Team PA players sitting on the turf at a mental performance session',['Highlands','PA','Aug 2024'],'A mental performance session')+'</div></section>';
  var hits=null;
  function paint(){$('.wallbox').classList.toggle('q',!!hits);$$('.cls').forEach(function(c){var y=c.dataset.y,h=hits&&hits[y]||{},k=0;$$('i',c).forEach(function(b,i){var on=!!h[i];b.classList.toggle('hit',on);if(on)k++});var L=D.wall.filter(function(w){return w[0]===y})[0];$('.n',c).textContent=hits?(k||''):L[1].length;c.classList.toggle('on',!hits&&y===Y)})}
  function cls(y,go){Y=y;hits=null;paint();$('#rl').hidden=true;$('#np').hidden=y!=='18U';var L=D.wall.filter(function(w){return w[0]===y})[0];$('#nh').textContent=y==='18U'?'On our 18U teams now':'Class of '+y;$('#ns').innerHTML=L[1].map(function(x){return nameStone(x)}).join('');if(go)$('#nl').scrollIntoView()}
  function find(s,go){s=s.replace(/\u00a0/g,' ').trim();var k=s.toLowerCase();if(k.length<2){cls(Y);return}hits={};var o=[];
    D.wall.slice().reverse().forEach(function(y){y[1].forEach(function(x,i){if((x[0]+' '+x[1].join(' ')).toLowerCase().indexOf(k)>-1){o.push([x,y[0]]);(hits[y[0]]=hits[y[0]]||{})[i]=1}})});
    paint();var t=o.length?o.length+(o.length===1?' name for ':' names for ')+s:'Nobody on the wall matches '+s;$('#rl').hidden=false;$('#rl span').textContent=t;$('#rl button').hidden=!o.length;$('#np').hidden=true;
    $('#nh').textContent=t;$('#ns').innerHTML=o.map(function(x){return nameStone(x[0],x[1])}).join('');if(go)$('#nl').scrollIntoView()}
  $('#rl button').addEventListener('click',function(){$('#nl').scrollIntoView()});relay(paint);
  m.addEventListener('click',function(e){var c=e.target.closest('.cls');if(c){e.preventDefault();$('#sr').value='';cls(c.dataset.y,1);return}var b=e.target.closest('[data-c]');if(b){$('#sr').value=b.dataset.c;find(b.dataset.c,1)}});
  $('#sr').addEventListener('input',function(){find(this.value)});$('#sr').addEventListener('keydown',function(e){if(e.key==='Enter'){this.blur();find(this.value,1)}});
  cls(D.wall.some(function(w){return w[0]===Y})?Y:'2027')};

P.schedule=function(m){var A='',M='',ms=[];allEvents().forEach(function(e){var k=e.s.slice(0,7);if(ms.indexOf(k)<0)ms.push(k)});
  m.innerHTML=head('Schedule','Fall and winter dates for our teams, in one calendar.','<div id="mm">'+flat(ms.map(function(k){return [MON[+k.slice(5)-1],'button','data-m="'+k+'"',k.slice(0,4)]}),['All','button','data-m=""'],{k:7.5,c:'two2 m6',l:'Month'})+'</div>')+'<section class="sec" style="padding-top:20px"><div class="w"><div class="chips" id="ag" role="group" aria-label="Age group"><button class="ch" data-a="">All ages</button>'+AGES.filter(function(a){return ofAge(a).some(function(t){return(t.sched||[]).length})}).map(function(a){return '<button class="ch" data-a="'+a+'">'+a+'</button>'}).join('')+'</div><div id="sl" aria-live="polite"></div></div></section>';
  function draw(){$$('#ag .ch').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.a===A)});$$('#mm .st').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===M)});
    var L=allEvents().map(function(e){return{s:e.s,e:e.e,n:e.n,w:e.w,t:e.t.filter(function(t){return!A||t.age===A})}}).filter(function(e){return e.t.length&&(!M||e.s.slice(0,7)===M)}),up=L.filter(coming),pa=L.filter(function(e){return !coming(e)}).reverse(),a=A?', '+A:'';
    $('#sl').innerHTML=(up.length?'<h2 style="margin:28px 0 12px">Coming up'+a+'</h2>'+up.map(function(e){return evRow(e)}).join(''):'')+(pa.length?'<h2 style="margin:38px 0 12px">Already played'+a+'</h2>'+pa.map(function(e){return evRow(e)}).join(''):'')||'<p style="margin:28px 0 0">No '+A+' dates that month. Tap All, or try another age.</p>'}
  $('#mm').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(b){M=b.dataset.m;draw()}});
  $('#ag').addEventListener('click',function(e){if(e.target.dataset.a!=null){A=e.target.dataset.a;draw()}});draw()};

/* dates from the team schedules on teampennsylvania.org (/tobin-13u/, /farster-16u/, /mendel-18u/); hosts and phones from /team-pa-events/ */
var EV=[['Team PA Yeti','2027-01-01','2027-01-03','Alliance qualifier'],['Team PA Winter Classic','2027-01-08','2027-01-10','Alliance qualifier'],['LB Legacy Invitational','2027-01-22','2027-01-24','NEFL qualifier'],['TPA March Softball Madness','2027-03-05','2027-03-07','']];
P.events=function(m){
  m.innerHTML=head('Our events','Team PA Events runs indoor tournaments at Highlands Sports Complex in Triadelphia, West Virginia, with the Northeast Fastpitch League and Alliance Fastpitch. Tap the weekends you want.','<div id="wk">'+flat(EV.map(function(e){var a=dt(e[1]),b=dt(e[2]);return [MON[a.getMonth()],'button','data-e="'+esc(e[0])+'" aria-label="'+esc(e[0])+', '+span({s:e[1],e:e[2]})+'"',a.getDate()+'-'+b.getDate()]}),['2027'],{k:9.5,c:'two2',l:'Weekends'})+'</div>')+
  '<section class="sec"><div class="w"><form novalidate><h2 id="eh">Your weekends</h2><p class="err" id="ee" role="alert" hidden>Pick at least one weekend.</p><div class="tst" id="el" style="margin:18px 0 26px">'+EV.map(function(e){return '<label class="ts pick"><input type="checkbox" name="ev" value="'+esc(e[0])+'"><span><b>'+span({s:e[1],e:e[2]})+'</b>'+esc(e[0])+(e[3]?'<br><small>'+e[3]+'</small>':'')+'</span></label>'}).join('')+'</div>'+
  '<div class="two"><div><label class="fld"><span>Age group</span><select name="age">'+AGES.map(function(a){return '<option>'+a+'</option>'}).join('')+'</select></label>'+fld('Team name','team')+fld('Town and state','town')+'</div><div>'+fld('Head coach','coach')+fld('Email','email','email')+fld('Phone','ph','tel')+'<p id="es" style="font-weight:700" aria-live="polite">No weekend picked yet.</p><button class="bt">Request a spot</button><p class="sample" style="margin:14px 0 0">Sample form. The club sets the age groups and entry fees for each weekend.</p></div></div></form></div></section>'+
  '<section class="on-navy sec"><div class="w two mid">'+win('img/highlands.webp',1024,683,'Team PA players lined up across the indoor turf',['Highlands','PA','Aug 2024'],'The club on the indoor turf')+'<div><h2>Talk to the people who run it</h2><p style="margin-top:12px">Jason White, <a class="tl" href="tel:7243220617">724-322-0617</a><br>Phil Larcinese, <a class="tl" href="tel:4124750853">412-475-0853</a><br><a class="tl" href="mailto:teampa.events@gmail.com">teampa.events@gmail.com</a></p></div></div></section>';
  function on(r){return $$('input[name=ev]:checked',r).map(function(x){return x.value})}
  function when(c){return EV.filter(function(e){return c.indexOf(e[0])>-1}).map(function(e){return e[0]+' ('+span({s:e[1],e:e[2]})+')'}).join(', ')}
  function show(){var c=on(m);$('#es').textContent=c.length?c.length+(c.length===1?' weekend: ':' weekends: ')+c.join(', '):'No weekend picked yet.';if(c.length)$('#ee').hidden=true;$$('#wk button').forEach(function(b){b.setAttribute('aria-pressed',c.indexOf(b.dataset.e)>-1)})}
  $('#el').addEventListener('change',show);show();
  $('#wk').addEventListener('click',function(e){var b=e.target.closest('[data-e]');if(!b||!$('form',m))return;var x=$$('input[name=ev]',m).filter(function(i){return i.value===b.dataset.e})[0];x.checked=!x.checked;show()});
  wire(m,function(f){return esc(f.team.value)+', '+esc(f.age.value)+', asking for '+esc(when(on(f)))+'.'},function(f){
    if(!on(f).length){$('#ee').hidden=false;$('#eh').scrollIntoView();$('input[name=ev]',f).focus({preventScroll:true});return false}
    return f.reportValidity()})};

P.tryouts=function(m){
  var T0=TEAM[q.get('team')];
  m.innerHTML='<section class="ph" style="padding-bottom:0"><div class="w"><h1>Tryouts</h1><p>National team tryouts for this season were held July 15 at Boston Ballfield Park in McKeesport. No 2027 date is posted yet, so tap your daughter\'s age group and get her name in early.</p><div class="ta">'+arch({h:226})+'</div></div></section>'+
  '<section class="sec on-navy" style="padding-top:34px"><div class="w" id="tf"></div></section>'+
  '<section class="sec"><div class="w two mid"><div><h2>Open spots now</h2><p style="margin-top:12px">Hall 16U National is adding two or three players: a pitcher, an infielder with third base experience and a catcher, 2028 to 2030 grads. A 2028 has to still be eligible for 16U.</p><p style="margin:0"><a class="bt nv" id="h16" href="tryouts.html?team=hall-16u">Pick Hall 16U</a></p></div>'+win('img/older-younger.webp',1024,768,'An older Team PA team standing behind one of the club\'s youngest teams',['Older','PA','Younger'],'One of the older teams with one of the youngest')+'</div></section>';
  var ps=(q.get('pos')||'').replace(/[^\w ]/g,'').slice(0,20);
  function opts(a){return '<option value="">Any '+a+' team</option>'+ofAge(a).map(function(t){return '<option value="'+t.id+'"'+(T0===t?' selected':'')+'>'+esc(t.name)+'</option>'}).join('')}
  function build(){$('#tf').innerHTML='<form><h2 id="th" aria-live="polite"></h2><div class="two" style="margin-top:18px"><div><label class="fld"><span>Team</span><select name="team" id="ts"></select></label>'+fld('Player first name','pn')+gyField('14U')+fld('Positions','pos','text','value="'+esc(ps)+'" required')+'</div><div>'+fld('Parent name','par')+fld('Parent email','em','email')+fld('Parent phone','ph','tel')+'<button class="bt" style="margin-top:6px">Send it to the club</button><p class="sample" style="margin:14px 0 0">Sample form.</p></div></div></form>';
    wire($('#tf'),function(f){return esc(f.pn.value)+' is down for '+esc(f.team.options[f.team.selectedIndex].text.replace(/^Any/,'any'))+'.'})}
  var set=archPick(m,function(a){if(!$('#th'))build();$('#th').textContent='Put her name down for '+a;$('#ts').innerHTML=opts(a);$('#tf input[name=gy]').placeholder=gradYear(a)},T0?T0.age:'14U');
  $('#h16').addEventListener('click',function(e){e.preventDefault();T0=TEAM['hall-16u'];set('16U');$('#tf').scrollIntoView()});
  if(T0)setTimeout(function(){$('#tf').scrollIntoView()},80)};

/* roles: teampennsylvania.org/coaching-staff/ ; team coaches: each team page */
P.about=function(m){
  var lead=[['Richele Hall','President and recruiting coordinator'],['Kara Sroka','Advisor to the president, board member'],['Denny Morgan','Website editor, board member'],['Jason White','Team PA Events coordinator'],['Phil Larcinese','Uniform coordinator, club leadership']],seen={},rest=[];
  lead.forEach(function(l){seen[l[0]]=1});
  D.teams.forEach(function(t){(t.coaches||[]).forEach(function(c){if(!seen[c[0]]){seen[c[0]]=1;rest.push([c[0],t.name])}})});
  rest.sort(function(a,b){return(CP[slug(b[0])]||0)-(CP[slug(a[0])]||0)});
  m.innerHTML='<section class="ph"><div class="w"><h1>About the club</h1><p>Team Pennsylvania Fastpitch started in 2009. The goal has stayed simple: be the best fastpitch organization in the state and hold our own with anybody in the country.</p></div></section>'+
  '<section class="sec on-navy" style="padding-top:34px"><div class="w"><h2>Who runs it</h2><div class="kgrid k5">'+lead.map(function(l){return ctile(l[0],l[1])}).join('')+'</div></div></section><div class="sock"></div>'+
  '<section class="sec"><div class="w two mid"><div><h2>What a family can expect</h2><p style="margin-top:12px">Good events. Each team plays the strongest regional and national schedule it can get into.</p><p>Older players helping younger ones. Alumni, current players and coaches mentor the teams coming up behind them.</p><p>A plan for college. From 9th grade on, every team follows the same recruiting process, built around a player\'s grades as much as her game.</p><p style="margin:0">Coaches who remember it is a game, and teams that show up for community charity events.</p></div>'+win('img/bench.webp',1024,682,'Team PA players with painted cheeks smiling on the bench',['','PA',''],'',1)+'</div></section>'+
  '<section class="sec on-stone"><div class="w two mid">'+win('img/coaches.webp',1024,683,'Team PA coaches talking on the turf',['On the turf','PA','Aug 2024'])+'<div><h2>Team coaches</h2><p style="margin-top:12px">Each coach is listed with the team they help run. Go to the team itself for its roster and schedule.</p><p style="margin:0"><a class="tl" href="teams.html">All 22 teams</a></p></div></div><div class="w" style="margin-top:36px"><div class="kgrid">'+rest.map(function(c){return ctile(c[0],c[1])}).join('')+'</div></div></section>'};

/* news: the club's Facebook page, facebook.com/Teampennsylvania, posts of Aug 16 to Dec 20, 2026 */
var NEWS=[
 ['December 20, 2026','Alexa Kelley is going to Cornell','The outfielder from Hall 18U National, class of 2027, has committed to Cornell.','','hall-18u-1'],
 ['December 19, 2026','Cam Temme picks George Mason','Temme pitches for Hall 18U National and graduates in 2028.','','hall-18u-11'],
 ['December 14, 2026','Sydney Bezila commits to Fairfield','She is a 2028 outfielder on Hall 18U National.','','hall-18u-12'],
 ['December 1, 2026','Hall 16U National is adding two or three players','A pitcher, an infielder with third base experience and a catcher, 2028 to 2030 grads. The club says more than 150 schools saw this team play in the fall. <a class="tl" href="tryouts.html?team=hall-16u">Ask about a spot</a>','',''],
 ['November 13, 2026','Down to Florida for the Clearwater Fall Classic','One of the last big weekends of the fall, on the infield dirt in Clearwater.','img/clearwater.webp|1194|790|Team PA lined up on the infield at the Clearwater Fall Classic|Clearwater, FL|PA|Nov 2026',''],
 ['October 30, 2026','Brooklynn Cipalla commits to Monmouth','She is a 2027 outfielder on Hall 18U National.','','hall-18u-51'],
 ['October 13, 2026','Easton Waller chooses James Madison','The pitcher and shortstop from Matlack 15U graduates in 2028.','','matlack-15u-88'],
 ['September 13, 2026','Three National teams, three tickets','Hall 18U, Hall 16U and Hall/Larcinese 14U all earned a place in the Alliance Fastpitch Championship Series the first weekend out, at the qualifier in Richmond, Virginia.','img/hall-18u-ticket.webp|1226|834|Hall 18U National with their ticket|Richmond, VA|AFCS|Sept 2026',''],
 ['August 16, 2026','The whole club in one building','Team PA Day brought the teams together at Highlands Sports Complex in Triadelphia, West Virginia.','club','']];
P.news=function(m){var a=NEWS[0],l=PL[a[4]];
  m.innerHTML='<section class="ph"><div class="w ld"><div><h1>News</h1><time>'+a[0]+'</time><h2>'+a[1]+'</h2><p>'+a[2]+'</p><p><a class="bt wh" href="player.html?p='+l.id+'">Her page</a></p></div><a href="player.html?p='+l.id+'" tabindex="-1" aria-hidden="true">'+face(l,1)+'</a></div></section><div class="sock"></div><section class="sec" style="padding-top:12px"><div class="w">'+NEWS.slice(1).map(function(n){var club=n[3]==='club',i=n[3]&&!club?n[3].split('|'):0,p=n[4]&&PL[n[4]];
  return '<article class="nw'+(i?'':p?' per':' nop')+'"><div><time>'+n[0]+'</time><h2>'+n[1]+'</h2><p>'+n[2]+(p?' <a class="tl" href="player.html?p='+p.id+'">Her page</a>':'')+'</p></div>'+(club?'<div class="fz">'+frieze('Find yourself')+'</div>':i?win(i[0],i[1],i[2],i[3],i.slice(4)):p?'<a href="player.html?p='+p.id+'" tabindex="-1" aria-hidden="true">'+face(p,1)+'</a>':'')+'</article>'}).join('')+'</div></section>';friezeOn(m)};

var PIC=[['img/hall-larcinese-14u-ticket.webp','Hall/Larcinese 14U National, Richmond, September 2026',1226,832],['img/club-frieze.webp','The whole club, Team PA Day, August 2026',3072,392],['img/hall-18u-ticket.webp','Hall 18U National, September 2026',1226,834],['img/pitcher-windup.webp','Top of the windup, September 2026',961,1200],['img/pitcher-release.webp','Out of the hand, August 2026',921,1228],['img/clearwater.webp','Clearwater Fall Classic, November 2026',1194,790],['img/bench.webp','Face paint and good seats',1024,682],['img/hall-larcinese-14u-trophy.webp','Hall/Larcinese 14U National, September 2026',1226,832],['img/older-younger.webp','One of the older teams with one of the youngest',1024,768],['img/highlands.webp','The club on the turf at Highlands, August 2024',1024,683],['img/mental.webp','A mental performance session, August 2024',1024,683],['img/coaches.webp','Coaches on the turf, August 2024',1024,683]];
P.photos=function(m){
  m.innerHTML='<section class="ph" style="padding-bottom:22px"><div class="w"><h1>Photos</h1><p>Tap one to see it big. Tap it again to go in closer.</p></div></section>'+frieze('Find yourself')+'<section class="sec" style="padding-top:20px"><div class="w"><div class="gal">'+PIC.map(function(p,i){return i===1?'':'<button data-i="'+i+'"><img src="'+p[0]+'" width="'+p[2]+'" height="'+p[3]+'" loading="'+(i>2?'lazy':'eager')+'" alt=""><span>'+esc(p[1])+'</span></button>'}).join('')+'</div><p style="margin:22px 0 0">More on <a class="tl" href="'+FB+'">Facebook</a> and <a class="tl" href="'+IG+'">Instagram</a>.</p></div></section>';
  friezeOn(m);var go=box(PIC);
  $('.gal').addEventListener('click',function(e){var b=e.target.closest('button');if(b)go(+b.dataset.i,b)})};

P.sponsors=function(m){m.innerHTML=head('Sponsors and partners','These businesses help pay for uniforms, equipment and technology. When you need what they do, call them first.')+'<section class="sec on-stone" style="padding:26px 0"><div class="w">'+sponsors()+'</div></section><section class="sec"><div class="w two"><div><h2>Put your business up here</h2><p style="margin-top:12px">Call Richele Hall at <a class="tl" href="tel:4012437822">401-243-7822</a> or send a note about becoming a sponsor.</p></div><form>'+fld('Business name','b')+fld('Your name','n')+fld('Email','e','email')+'<button class="bt">Send</button><p class="sample" style="margin:14px 0 0">Sample form.</p></form></div></section>';wire(m,function(f){return 'Thank you, '+esc(f.n.value)+'.'})};

P.contact=function(m){m.innerHTML='<section class="ph split ct"><div class="w cc">'+key('<img src="img/c/richele-hall.webp" alt="Richele Hall" width="320" height="320">')+'<div><h1>Richele Hall</h1><p>President and recruiting coordinator</p></div></div></section><div class="sock"></div><section class="sec"><div class="w two"><div><p style="margin:0 0 6px"><a class="bt" href="tel:4012437822">Call 401-243-7822</a></p><p style="margin:16px 0 0"><a class="tl" href="mailto:richelehall@gmail.com">richelehall@gmail.com</a></p><p style="margin:24px 0 0"><b>Tournaments:</b> <a class="tl" href="events.html">Team PA Events</a><br><b>Follow along:</b> <a class="tl" href="'+FB+'">Facebook</a>, <a class="tl" href="'+IG+'">Instagram</a>, <a class="tl" href="'+X+'">X</a></p></div><form><label class="fld"><span>What is it about?</span><select name="s"><option>Playing for Team PA</option><option>I am a college coach</option><option>Entering a tournament</option><option>Sponsoring the club</option><option>Something else</option></select></label>'+fld('Your name','n')+fld('Email','e','email')+'<label class="fld"><span>Message</span><textarea name="t" required></textarea></label><button class="bt nv">Send message</button><p class="sample" style="margin:14px 0 0">Sample form.</p></form></div></section>';wire(m,function(f){return 'Thank you, '+esc(f.n.value)+'.'})};

/* ================= frame ================= */
var here=location.pathname.split('/').pop()||'index.html';
function lk(n){return '<a href="'+n[1]+'"'+(n[1]===here?' aria-current="page"':'')+'>'+n[0]+'</a>'}
document.body.insertAdjacentHTML('afterbegin','<header class="hd"><div class="in"><button class="hb" id="mo" aria-haspopup="dialog"><i></i>Menu</button><nav class="l" aria-label="Main">'+NAV.slice(0,5).map(lk).join('')+'</nav><a class="lg" href="index.html"><img src="img/logo.webp" width="104" height="104" alt="Team Pennsylvania Fastpitch home"></a><nav class="r" aria-label="More">'+NAV.slice(5).filter(function(n){return n[0]!=='Photos'}).map(lk).join('')+'</nav><a class="hb" href="contact.html">Contact</a></div></header>'+
 '<div class="mn" id="mn" role="dialog" aria-modal="true" aria-label="Menu"><div class="top"><button class="hb" id="mc">Close</button><b>Team Pennsylvania</b></div><ul><li>'+lk(['Home','index.html'])+'</li>'+NAV.map(function(n){return '<li>'+lk(n)+'</li>'}).join('')+'</ul><img src="img/logo.webp" width="190" height="190" alt="" loading="lazy"></div>');
document.body.insertAdjacentHTML('beforeend','<footer class="ft"><div class="w"><div><a href="tel:4012437822">401-243-7822</a><a href="mailto:richelehall@gmail.com">Email</a><a href="'+FB+'">Facebook</a><a href="'+IG+'">Instagram</a><a href="'+X+'">X</a></div><p>Sample site built for Team Pennsylvania Fastpitch by Main Line Web Design. Not the club\'s official site.</p></div></footer>');
$('#mo').addEventListener('click',function(){$('#mn').classList.add('on');$('#mc').focus()});
function shut(){$('#mn').classList.remove('on');$('#mo').focus()}
$('#mc').addEventListener('click',shut);addEventListener('keydown',function(e){if(e.key==='Escape'&&$('#mn').classList.contains('on'))shut()});
P[page]($('main'));
})();
