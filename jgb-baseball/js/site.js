/* JG Baseball sample. No trackers; every form here stays on this page and sends nothing. */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var A=window.JGB_ALUMNI||[];
var ARR='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h12v12h-3.4V6.8L3.4 15 1 12.6 9.2 4.4H3z" fill="currentColor"/></svg>';

/* menu */
var m=$('#menu'),mo=$('#menuOpen'),mc=$('#menuClose');
function menu(o){m.hidden=!o;document.body.classList.toggle('lock',o);mo.setAttribute('aria-expanded',o);(o?mc:mo).focus()}
if(m){mo.onclick=function(){menu(true)};mc.onclick=function(){menu(false)};document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)menu(false)})}

/* the interchange: tap a high school, the ball rolls there and the big sign changes */
var ramp=$('#ramp'),pickHS=function(){};
if(ramp){
 var J=$('#cJ'),G=$('#cG'),ball=$('#ball'),vms=$('#vms'),home=vms&&vms.innerHTML,LJ=J.getTotalLength(),LG=G.getTotalLength();
 var smp=function(p,L){var o=[];for(var i=0;i<=240;i++){var q=p.getPointAtLength(L*i/240);o.push([L*i/240,q.x,q.y])}return o};
 var SJ=smp(J,LJ),SG=smp(G,LG);
 var near=function(S,x,y){var b=S[0],d=1e12;S.forEach(function(s){var e=(s[1]-x)*(s[1]-x)+(s[2]-y)*(s[2]-y);if(e<d){d=e;b=s}});return b};
 // the two places the roads cross
 var X=[[1360,215],[935,755]].map(function(c){return[near(SJ,c[0],c[1])[0],near(SG,c[0],c[1])[0]]});
 var cur={r:'J',t:near(SJ,1390,320)[0]},raf=0,calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 var put=function(r,t){var p=(r==='J'?J:G).getPointAtLength(t);ball.setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+(t/4)+')')};
 put(cur.r,cur.t);
 var roll=function(r,t){
  var legs=[];
  if(r===cur.r)legs=[[r,cur.t,t]];
  else{var best=null;X.forEach(function(x){var a=cur.r==='J'?x[0]:x[1],b=r==='J'?x[0]:x[1],d=Math.abs(cur.t-a)+Math.abs(t-b);if(!best||d<best[0])best=[d,a,b]});legs=[[cur.r,cur.t,best[1]],[r,best[2],t]]}
  var tot=legs.reduce(function(s,l){return s+Math.abs(l[2]-l[1])},0)||1,dur=Math.min(1100,350+tot*.35),t0=0;
  cancelAnimationFrame(raf);
  if(calm){cur={r:r,t:t};put(r,t);return}
  raf=requestAnimationFrame(function step(ts){
   t0=t0||ts;var k=Math.min(1,(ts-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,d=e*tot,i=0;
   while(i<legs.length-1&&d>Math.abs(legs[i][2]-legs[i][1])){d-=Math.abs(legs[i][2]-legs[i][1]);i++}
   var l=legs[i],pos=l[1]+(l[2]>l[1]?1:-1)*Math.min(d,Math.abs(l[2]-l[1]));cur={r:l[0],t:pos};put(l[0],pos);
   if(k<1)raf=requestAnimationFrame(step);
  });
 };
 $$('.ex',ramp).forEach(function(b){
  b.onclick=function(){
   var on=b.getAttribute('aria-pressed')==='true';
   $$('.ex',ramp).forEach(function(o){o.setAttribute('aria-pressed','false')});
   if(on){if(vms)vms.innerHTML=home;else pickHS('');return}
   b.setAttribute('aria-pressed','true');
   var r=b.dataset.r,S=r==='J'?SJ:SG;roll(r,near(S,+b.dataset.px,+b.dataset.py)[0]);
   if(!vms){pickHS(b.dataset.hs,1);return}
   var h=b.dataset.hs,L=A.filter(function(a){return a[1]===h}),C=[];
   var n={};L.forEach(function(a){if(a[2])a[2].split(' / ').forEach(function(c){if(!/Orioles|Brewers/.test(c)){if(!n[c])C.push(c);n[c]=(n[c]||0)+1}})});C=C.filter(function(c){return c.indexOf(b.dataset.star.split(', ')[1])<0}).sort(function(x,y){return n[y]-n[x]||x.length-y.length});
   vms.innerHTML='<span class="tab">'+L.length+' players</span><h2 class="hs">'+esc(h)+'</h2><p class="sub"><b>'+esc(b.dataset.star)+'.</b> '+(C.length?'Also '+esc(C.slice(0,2).join(' and '))+(C.length>2?', and more.':'.'):'')+'</p><a class="go" href="alumni.html?hs='+encodeURIComponent(h)+'">See who they are '+ARR+'</a>';
  };
 });
}

/* lanes: one lane per team at that age */
var lanes=$('#lanes');
if(lanes){
 var T=window.JGB_TEAMS,DN='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.4 0h3.2v6H11L6 12 1 6h3.4z" fill="currentColor"/></svg>';
 var AR='<svg class="arr" viewBox="0 0 26 74" aria-hidden="true"><path d="M13 0L25 30H17V74H9V30H1z" fill="#fff"/></svg>';
 var draw=function(age){
  var L=T.filter(function(t){return t.age===age});
  $$('#ages button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.a===age)});
  lanes.dataset.n=L.length;
  lanes.innerHTML=L.map(function(t){return'<a class="lane" href="team-'+t.s+'.html"><span class="div">'+esc(t.d||t.age)+DN+'</span><span class="pt"><span>'+esc(t.a)+'</span>'+(t.b?'<span>'+esc(t.b)+'</span>':'')+'</span>'+AR+'<em>Team</em></a>'}).join('');
 };
 $$('#ages button').forEach(function(b){b.onclick=function(){draw(b.dataset.a)}});
 draw('13U');
}

/* dues counter */
var cnt=$('#cnt');
if(cnt){
 var P={mm:110,youth:180,hs:100},Q={mm:0,youth:1,hs:0};
 var sum=function(){
  var all=[];Object.keys(Q).forEach(function(k){for(var i=0;i<Q[k];i++)all.push(P[k])});all.sort(function(a,b){return b-a});
  var tot=all.reduce(function(s,p,i){return s+(i?p/2:p)},0);
  Object.keys(Q).forEach(function(k){$('output[data-k='+k+']').textContent=Q[k]});
  $('#ctot').textContent='$'+(tot%1?tot.toFixed(2):tot)+' a month';
  $('#csub').textContent=all.length>1?'One at full price, '+(all.length-1)+' at half with the sibling discount.':all.length?'One player, full price.':'Add a player.';
 };
 $$('button',cnt).forEach(function(b){b.onclick=function(){var k=b.dataset.k;Q[k]=Math.max(0,Math.min(6,Q[k]+(+b.dataset.d)));sum()}});sum();
}

/* alumni finder */
var hsl=$('#hsl');
if(hsl){
 var by='hs',q='',yr='',NOHS='High school not listed';
 var qs=new URLSearchParams(location.search);
 var list=function(open){
  var g={};
  A.forEach(function(a){
   if(yr&&String(a[3])!==yr)return;
   if(q&&(a[0]+' '+a[1]+' '+a[2]).toLowerCase().indexOf(q)<0)return;
   var ks=by==='hs'?[a[1]||NOHS]:(a[2]?a[2].split(' / '):[]);
   ks.forEach(function(k){(g[k]=g[k]||[]).push(a)});
  });
  var ks=Object.keys(g).sort(function(x,y){if(open&&x===open)return -1;if(open&&y===open)return 1;if(x===NOHS)return 1;if(y===NOHS)return -1;return g[y].length-g[x].length||x.localeCompare(y)});
  hsl.innerHTML=ks.length?ks.map(function(k){return'<details'+(k===open||(q&&ks.length<7)?' open':'')+'><summary><span>'+esc(k)+'</span><i>'+g[k].length+'</i></summary><ul>'+g[k].slice().sort(function(a,b){return b[3]-a[3]}).map(function(a){return'<li><b>'+esc(a[0])+'</b><span>'+a[3]+'</span>'+(by==='hs'?(a[2]?'<small>'+esc(a[2])+'</small>':''):(a[1]?'<small>'+esc(a[1])+' High School</small>':''))+'</li>'}).join('')+'</ul></details>'}).join(''):'<p class="mt">Nobody on the list matches that. Try a last name or a school.</p>';
 };
 $('#aq').oninput=function(){q=this.value.trim().toLowerCase();list()};
 $('#ay').onchange=function(){yr=this.value;list()};
 $$('#aby button').forEach(function(b){b.onclick=function(){by=b.dataset.by;$$('#aby button').forEach(function(o){o.setAttribute('aria-pressed',o===b)});list()}});
 var press=function(h){$$('.ex').forEach(function(o){o.setAttribute('aria-pressed',o.dataset.hs===h)})};
 pickHS=function(h,go){q='';yr='';by='hs';$('#aq').value='';$('#ay').value='';$$('#aby button').forEach(function(o){o.setAttribute('aria-pressed',o.dataset.by==='hs')});list(h);if(go)hsl.scrollIntoView({block:'start'})};
 var h0=qs.get('hs');press(h0);list(h0);if(h0)hsl.scrollIntoView({block:'start'});
}

/* players board */
var pb=$('#board');
if(pb){
 var f={c:'',p:''};
 $$('.chips button').forEach(function(b){b.onclick=function(){
  var k=b.parentNode.dataset.f;f[k]=b.dataset.v;$$('button',b.parentNode).forEach(function(o){o.setAttribute('aria-pressed',o===b)});
  var n=0;$$('.pl',pb).forEach(function(x){var s=(!f.c||x.dataset.c===f.c)&&(!f.p||x.dataset.p.split(' ').indexOf(f.p)>=0);x.style.display=s?'':'none';n+=s});
  $('#pcount').textContent=n===0?'Nobody fits both. Try another class.':n===1?'1 player':n+' players';
 }});
}

/* tryout nights follow the age picked */
var tf=$('#tryform');
if(tf){
 var N={mm:[['Monday','Batting cages'],['Tuesday','Field practice']],youth:[['Tuesday','Field practice'],['Thursday','Batting cages']]};
 var nights=function(){
  var a=$('input[name=age]:checked',tf),box=$('#nights');if(!a)return;var v=+a.value,k=v<=10?'mm':v<=14?'youth':'hs';
  if(k==='hs'){box.innerHTML='<p>High school players try out after their high school season ends. Send this now and Coach JG has your player on the list.</p>';return}
  box.innerHTML='<p style="font-weight:800;margin-bottom:6px">Which day?</p><div class="pick">'+N[k].map(function(n,i){return'<label><input type="radio" name="night" value="'+n[0]+'"'+(i?'':' checked')+'><span>'+n[0]+'<small>'+n[1]+'</small></span></label>'}).join('')+'</div><p class="small" style="margin-top:8px">The club sends the time and the field when you ask.</p>';
 };
 var qa=new URLSearchParams(location.search).get('age');
 if(qa){var want=qa==='2027'?17:parseInt(qa,10);$$('input[name=age]',tf).forEach(function(r){if(+r.value===want)r.checked=true})}
 $$('input[name=age]',tf).forEach(function(r){r.onchange=nights});nights();
}

/* register: only the teams in the program picked */
var rf=$('#regform');
if(rf){
 var ts=$('#r2'),all=$$('option',ts);
 var fit=function(){var p=$('input[name=prog]:checked',rf).value;ts.replaceChildren.apply(ts,all.filter(function(o){return !o.dataset.p||o.dataset.p===p}));ts.selectedIndex=0};
 $$('input[name=prog]',rf).forEach(function(r){r.onchange=fit});fit();
}

/* every form is a sample */
$$('form[data-sample]').forEach(function(fm){
 fm.noValidate=true;
 fm.onsubmit=function(e){
  e.preventDefault();var bad=null,er=$('.err',fm);
  $$('[required]',fm).forEach(function(i){if(!bad&&!i.value.trim())bad=i});
  if(bad){er.textContent='Please fill in: '+(fm.querySelector('label[for='+bad.id+']')||{}).textContent+'.';bad.focus();return}
  er.textContent='';var d=$('#'+fm.dataset.sample),who=$('[name=player]',fm),ng=$('input[name=night]:checked',fm),ag=$('input[name=age]:checked',fm);
  $('.dm',d).textContent=(who&&who.value?who.value:'Your message')+(ag?', '+ag.value+'U':'')+(ng?', '+ng.value+' workout':'')+'. This is a sample site, so nothing was sent and nothing was saved.';
  fm.hidden=true;d.hidden=false;d.scrollIntoView({block:'center'});
 };
});

/* lightbox */
var lb=$('#lb');
if(lb){
 var im=$('img',lb),cap=$('#lbc'),I=$$('[data-lb]'),k=0;
 var show=function(i){k=(i+I.length)%I.length;im.src=I[k].dataset.lb;im.alt=cap.textContent=I[k].dataset.c||''};
 I.forEach(function(b,i){b.onclick=function(){show(i);lb.hidden=false;document.body.classList.add('lock');$('#lbx').focus()}});
 var shut=function(){lb.hidden=true;document.body.classList.remove('lock');I[k].focus()};
 $('#lbx').onclick=shut;$('#lbp').onclick=function(){show(k-1)};$('#lbn').onclick=function(){show(k+1)};
 document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')shut();if(e.key==='ArrowRight')show(k+1);if(e.key==='ArrowLeft')show(k-1)});
}
})();
