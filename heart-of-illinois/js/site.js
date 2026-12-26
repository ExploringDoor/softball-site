/* Heart of Illinois Basketball: header, menu, footer, the shirt, and the X on the home page. The inner pages are in pages.js. */
(function(){
  var H=window.HOI,$=function(i){return document.getElementById(i)},D=document;
  var here=location.pathname.split('/').pop()||'index.html',root=D.body.getAttribute('data-root')||'';

  /* ---------- header, menu, footer: the same on every page ---------- */
  $('top').innerHTML='<a class="name" href="'+root+'index.html"><span>Heart of</span><span>Illinois</span><span>Basketball</span><small>Peoria, Illinois</small></a>'+
    '<a class="logo" href="'+root+'index.html"><img src="'+root+'img/logo.webp" width="550" height="515" alt="Heart of Illinois logo: HEART over a shield with HOI"></a>'+
    '<div class="right"><a href="'+root+'teams.html">Teams</a><a href="'+root+'college.html">College list</a><a href="'+root+'contact.html">Contact</a>'+
    '<button class="tape white menu-b" id="menu-b" type="button" aria-expanded="false" aria-controls="menu">Menu</button></div>'+
    '<nav class="menu" id="menu" aria-label="Pages" hidden><ul>'+H.pages.map(function(p){
      return '<li><a href="'+root+p[0]+'"'+(p[0]===(D.body.getAttribute('data-page')||here)?' aria-current="page"':'')+'>'+p[1]+'</a></li>'}).join('')+
      '</ul><p><a href="tel:'+H.contact.tel+'">Call Riley, '+H.contact.phone+'</a></p></nav>';
  var mb=$('menu-b'),m=$('menu');
  function menu(o){if(o)scrollTo(0,0);m.hidden=!o;mb.textContent=o?'Close':'Menu';mb.setAttribute('aria-expanded',o);D.documentElement.classList.toggle('locked',o)}
  mb.onclick=function(){menu(m.hidden)};
  D.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){menu(false);mb.focus()}});

  var c=H.contact;
  $('foot').innerHTML='<div><p><b>'+c.person+'</b>, '+c.role+'</p><p class="reach"><a href="tel:'+c.tel+'">'+c.phone+'</a> <a href="mailto:'+c.email+'">'+c.email+'</a></p><p>'+c.mail+'</p></div>'+
    '<p class="reach">'+Object.keys(H.social).map(function(k){return '<a href="'+H.social[k]+'" rel="noopener">'+k+'</a>'}).join(' ')+'</p>'+
    '<p class="fine">Sample site built for Heart of Illinois Basketball by Main Line Web Design. Not the club&rsquo;s official site.</p>';

  /* ---------- every tryout, by date ---------- */
  function nth(n){return n+(n===3?'rd':'th')}
  var M=['January','February','March','April','May','June','July','August','September','October','November','December'];
  function day(s){var a=s.split('-');return M[a[1]-1]+'\u00a0'+(+a[2])}
  function week(s){var a=s.split('-');return ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date(+a[0],a[1]-1,+a[2]).getDay()]+'<i class="k">,</i> '+day(s)}
  function open(d){var a=d.d.split('-');return new Date(+a[0],a[1]-1,+a[2],23,59)>=new Date()}
  var sun=$('sundays');
  if(sun) sun.innerHTML=H.tryouts.filter(function(t){return t.days.some(open)}).sort(function(a,b){return a.days[0].d<b.days[0].d?-1:a.days[0].d>b.days[0].d?1:a.who<b.who?1:-1}).map(function(t){
    var same=t.days.length===2&&t.days[0].t===t.days[1].t;
    return '<li><a href="'+root+'tryouts.html?who='+t.who+'&amp;grade='+t.from+'"><b>'+(t.who==='girls'?'Girls':'Boys')+', '+nth(t.from)+' to '+nth(t.to)+'</b><span>'+
      (same?day(t.days[0].d)+' and '+day(t.days[1].d)+'<br>'+t.days[0].t:t.days.map(function(d){return day(d.d)+(t.days.length>1?', ':'<br>')+d.t}).join('<br>'))+'</span><i class="tape">Sign up</i></a></li>'}).join('');

  /* ---------- the X ---------- */
  H.fn={nth:nth,day:day,week:week,open:open,root:root,shirt:jerseySvg};
  var x=$('x'); if(!x) return;
  var spot=$('spot'),xr=$('x-real'),ask=$('ask'),jersey=$('jersey'),go=$('go'),who=$('who'),goWas=go.innerHTML,whoWas=who.innerHTML,side=null,drawn=-1e4;

  /* A quick second tap lands on whatever has just appeared under the finger. Nothing on the floor answers until it has been there 350 ms. */
  function fresh(){drawn=performance.now()}
  spot.addEventListener('click',function(e){if(performance.now()-drawn<350){e.preventDefault();e.stopPropagation()}},true);

  /* The 2026 black shirt, drawn from the Titanium Division team photo: red armhole trim that runs on into the side panel,
     red V band, black hem, number low on the right of the shield. */
  function jerseySvg(num){
    var half='<path fill="#e91921" d="M50 13C57 48 55 86 19 113C22 170 24 250 22 331C28 333.6 34 335.6 41.5 337.4C41 268 40 205 36 158C34.5 137 35 124 41 113C62 87 63 48 57.5 10.5z"/>'+
      '<path fill="#b90f17" d="M19 113C22 170 24 250 22 331C24.6 332.1 27.2 333.1 30 334C31 255 30 190 27 142C26 127 23.5 117 19 113z"/>';
    return '<svg viewBox="0 0 240 350" aria-hidden="true">'+
    '<path fill="#3a2800" fill-opacity=".36" d="M30 334C86 357 176 356 231 337C228 268 228 214 226 150L205 330z"/>'+
    '<path fill="#17171a" d="M50 13L83 4C104 14 136 14 157 4L190 13C183 48 185 86 221 113C218 170 216 250 218 331C170 350 70 350 22 331C24 250 22 170 19 113C55 86 57 48 50 13z"/>'+
    '<path fill="#2a2a2f" d="M70 342.2C65 306 70 270 92 240C80 272 78 308 83 343.7zM176 341.6C172 306 176 268 194 232C188 270 187 306 189 339.1zM74 98C82 88 88 78 90 66C94 80 88 92 74 98z"/>'+
    '<path fill="#0a0a0b" d="M83 343.7C78 308 80 272 92 240C86 274 86 308 91 344.4zM189 339.1C187 306 188 270 194 232C194 270 194 304 195.5 337.8z"/>'+
    half+'<g transform="matrix(-1 0 0 1 240 0)">'+half+'</g>'+
    '<path fill="#060607" d="M89 8C106 14.5 134 14.5 151 8L148 24L120 57L92 24z"/>'+
    '<path fill="#8f0c13" d="M88 5.6C106 13.5 134 13.5 152 5.6L149 14C132 21 108 21 91 14z"/>'+
    '<path fill="#e91921" d="M80 5L90.5 2C95 25 105 43 120 55C135 43 145 25 149.5 2L160 5C155 34 141 56 120 71C99 56 85 34 80 5z"/>'+
    '<path fill="#b90f17" d="M120 55V71C117.8 69.5 115.7 67.9 113.7 66.2L118 53.3z"/>'+
    '<image href="'+root+'img/logo.webp" x="47" y="93" width="146" height="136.7"/>'+
    '<text id="num" x="150" y="304" font-size="72" text-anchor="middle" fill="#e91921" stroke="#f7f6f1" stroke-width="6" paint-order="stroke" stroke-linejoin="round">'+(num||'')+'</text></svg>'}

  function choose(title,list,cls,fn){
    ask.innerHTML='<h2>'+title+'</h2><div class="pick '+cls+'">'+list.map(function(o){return '<button class="tape" type="button" data-v="'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div>'+(cls==='two'?'':'<button class="redo" type="button">Start over</button>');
    var rd=ask.querySelector('.redo'); if(rd) rd.onclick=reset;
    ask.querySelectorAll('.pick button').forEach(function(b){b.onclick=function(){fn(b.getAttribute('data-v'))}});
    ask.querySelector('button').focus({preventScroll:true}); fresh();
  }
  function stand(){
    if(spot.classList.contains('on')) return;
    spot.classList.add('on','asking'); jersey.innerHTML=jerseySvg(); jersey.hidden=false; ask.hidden=false; x.tabIndex=-1;
    choose('Who is it for?',[['girls','A girl'],['boys','A boy']],'two',function(v){side=v;grade()});
  }
  function grade(){
    var g=[],i; for(i=3;i<=(side==='girls'?11:8);i++) g.push([i,nth(i)]);
    choose(side==='girls'?'Her grade now?':'His grade now?',g,'',function(v){show(+v)});
  }
  function show(g){
    var t=H.tryouts.filter(function(t){return t.who===side&&g>=t.from&&g<=t.to})[0],left=t.days.filter(open),girl=side==='girls';
    spot.classList.remove('asking'); $('num').textContent=g;
    var same=left.length===2&&left[0].t===left[1].t,when;
    if(!left.length) when='<p>Those tryouts are done. Email Riley and she&rsquo;ll work '+(girl?'her':'him')+' in to another one.</p>';
    else if(same) when='<p><b>'+week(left[0].d)+'<br>or '+day(left[1].d)+'</b>'+left[0].t+'</p>';
    else if(left.length>1) when='<p>'+left.map(function(d){return '<b>'+week(d.d)+'</b>'+d.t}).join('')+'</p>';
    else when='<p><b>'+week(left[0].d)+'</b>'+left[0].t+'</p>';
    ask.innerHTML='<h2 tabindex="-1">'+nth(g)+' grade '+(girl?'girls':'boys')+'</h2>'+when+'<button class="redo" type="button">Start over</button>';
    ask.querySelector('.redo').onclick=reset; ask.querySelector('h2').focus({preventScroll:true});
    go.innerHTML='<span>Save '+(girl?'her':'his')+' spot</span>'; go.href='tryouts.html?who='+side+'&grade='+g;
    if(!left.length){go.innerHTML='<span>Email Riley</span>';go.href='mailto:'+H.contact.email}
    who.innerHTML=left.length?'<b>'+H.gym.name+', '+H.gym.city+'.</b> It&rsquo;s '+H.fee+'. '+t.checkin+(left.length>1?' Come to one day or both.':' Bring a ball and water.'):whoWas;
    fresh();
  }
  function reset(){
    spot.classList.remove('on','asking'); jersey.hidden=true; ask.hidden=true; go.innerHTML=goWas; go.href='tryouts.html'; who.innerHTML=whoWas; x.tabIndex=0; x.focus({preventScroll:true}); fresh();
  }
  x.onclick=stand; xr.onclick=stand;
})();
