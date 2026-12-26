/* Heart of Illinois Basketball: everything the inner pages draw from data.js. */
(function(){
  var H=window.HOI,F=H.fn,D=document,$=function(i){return D.getElementById(i)},root=F.root,nth=F.nth;
  function by(id){return H.teams.filter(function(t){return t.id===id})[0]}
  function who(s){return s==='girls'?{she:'she',her:'her',poss:'her',She:'She',His:'Her',one:'girl'}:{she:'he',her:'him',poss:'his',She:'He',His:'His',one:'boy'}}
  function ft(s){return String(s).replace(/(\d)'(\d+)/,'$1\u2019$2\u201d')}
  function esc(s){return String(s).replace(/'/g,'\u2019').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function pic(p,small){return root+'img/t/'+p[0]+(small&&p[0].indexOf('..')<0?'-s':'')+'.webp'}
  /* nothing answers a tap for 350 ms after new buttons appear under the finger */
  function guard(el){var t=-1e4;el.addEventListener('click',function(e){if(performance.now()-t<350){e.preventDefault();e.stopPropagation()}},true);return function(){t=performance.now()}}
  /* a phone number has ten digits, an email has an @ and a dot */
  function reach(v){v=v.trim();return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||(/^[\d\s().+-]+$/.test(v)&&/^1?\d{10}$/.test(v.replace(/\D/g,'')))}
  function trys(side,g){return H.tryouts.filter(function(t){return t.who===side&&g>=t.from&&g<=t.to})[0]}
  function days(t){var l=t.days.filter(F.open);return l.length?F.week(l[0].d).replace(/<[^>]*>/g,'')+(l.length>1?' or '+F.day(l[1].d):''):''}

  /* ---------- teams ---------- */
  if($('wall')){
    var A=[17,16,15,14,13,12,11,10,9],h='';
    var men=function(t){
      if(t.pics.length){var p=t.pics[0];return '<div class="row'+(t.solo?' solo':'')+'" style="--ar:'+(p[1]/p[2]).toFixed(3)+'"><a href="teams/'+t.id+'.html"><img src="'+pic(p,1)+'" width="'+p[1]+'" height="'+p[2]+'" loading="lazy" alt="Heart of Illinois '+esc(t.name)+' team photo, 2025 season"><span class="nm"><b>'+esc(t.name).replace('Wylder, Corwin &amp; Kelly','WCK')+'</b><i class="tape red">Meet them</i></span></a></div>'}
      return '<div class="row nop" id="'+t.id+'"><button type="button" aria-expanded="false"><span class="nm"><b>'+t.name+'</b><i class="tape white">See the names</i></span></button><div class="in-place" hidden><ul class="names">'+t.roster.map(function(r){return '<li><b>'+(r[0]||'&middot;')+'</b>'+esc(r[1])+'</li>'}).join('')+'</ul>'+(t.did.length?'<p>'+t.did.join(' ')+' 2025.</p>':'')+'<p>They played United Hoops tournaments in Jacksonville, Peoria and Bloomington, Illinois.</p><a class="tape red" href="tryouts.html?who='+t.side+'&amp;grade='+(t.age-6)+'"><span>'+nth(t.age-6)+' grade tryouts</span></a></div></div>'};
    var block=function(id,label,list){
      var ph=list.filter(function(t){return t.pics.length}),no=list.filter(function(t){return !t.pics.length}); if(ph.length===1) ph[0].solo=1;
      return '<section class="age" id="'+id+'"><h2>'+label+'</h2><div class="just">'+ph.map(men).join('')+'</div>'+no.map(men).join('')+'</section>'};
    A.forEach(function(a){h+=block('u'+a,a+'U',H.teams.filter(function(t){return t.age===a&&t.side==='girls'}))});
    h+=block('boys','Boys',H.teams.filter(function(t){return t.side==='boys'}));
    $('wall').innerHTML=h;
    $('jump').innerHTML='<li><a class="w" href="#u17">Girls</a></li>'+A.map(function(a){return '<li><a href="#u'+a+'" aria-label="Girls '+a+'U">'+a+'</a></li>'}).join('')+'<li><a class="w" href="#boys">Boys</a></li>';
    D.querySelectorAll('.nop button').forEach(function(b){var f=guard(b);b.onclick=function(){var o=b.nextElementSibling,op=o.hidden;o.hidden=!op;b.setAttribute('aria-expanded',op);b.querySelector('i').textContent=op?'Close':'See the names';f()}});
    if(location.hash){var el=D.querySelector(location.hash);if(el){el.scrollIntoView();var bt=el.querySelector('button');if(el.className.indexOf('nop')>0&&bt)bt.click()}}
  }

  /* ---------- one team ---------- */
  var tid=D.body.getAttribute('data-team');
  if(tid){
    var t=by(tid),L=function(r){return '<li><span class="n">'+(r[0]||'&nbsp;')+'</span><div><b>'+esc(r[1])+'</b>'+((r[2]||r[3]||r[5])?'<small>'+[[r[3],ft(r[2])].filter(Boolean).join(', '),r[5]&&(r[5]+(r[4]?', class of '+r[4]:''))].filter(Boolean).join('<br>')+'</small>':(r[4]?'<small>Class of '+r[4]+'</small>':''))+'</div></li>'};
    $('did').innerHTML=t.did.map(function(d){return '<li>'+d+'</li>'}).join('');$('fin').hidden=!t.did.length;
    $('roster').innerHTML='<h2>2025 roster</h2>'+(t.groups?t.groups.map(function(g){return '<h3>'+g[0]+'</h3><ol>'+g[1].map(L).join('')+'</ol>'}).join(''):'<ol>'+t.roster.map(L).join('')+'</ol>');
    var ph=t.pics.slice(1).map(function(p){return '<figure style="margin:'+(p[0].indexOf('raining')>0?'0':'0 0 12px')+'"><img src="'+pic(p)+'" width="'+p[1]+'" height="'+p[2]+'" loading="lazy" alt="Heart of Illinois '+esc(t.name)+', another team photo from 2025">'+(p[0].indexOf('raining')>0?'<figcaption class="fine2">With the Platinum plaque from Raining 3&rsquo;s, East Peoria, April 5 and 6, 2025.</figcaption>':'')+'</figure>'}).join('');
    var one=t.sched.length===1,rd=one?'<div><h2>Where they played</h2><p class="lead">United Hoops tournaments in Jacksonville, Peoria and Bloomington, Illinois. Our younger and regional teams play mostly local.</p></div>'
      :'<div><h2>2025 on the road</h2><ol>'+t.sched.map(function(s){return '<li><b>'+(s[1]||'A few times')+'</b><span><strong>'+s[0]+'</strong>'+s[2]+(s[3]?'. '+s[3]:'')+'</span></li>'}).join('')+'</ol></div>';
    $('road').className='pad road'+(ph?' with':''); $('road').innerHTML=rd+(ph?'<div>'+ph+'</div>':'');
    var g=t.age-6,w=who(t.side),tr=trys(t.side,g),dd=days(tr);
    $('next').innerHTML='<div><h2>Next up</h2><p>'+t.age+'U is the '+nth(g)+' grade team. Is your '+(t.side==='girls'?'daughter':'son')+' in '+nth(g)+' now? '+(dd?w.His+' tryout is '+dd+', 2027.':'Those tryouts are done, but Riley can still work '+w.her+' in.')+'</p></div><a class="tape" href="'+root+'tryouts.html?who='+t.side+'&amp;grade='+g+'"><span>'+nth(g)+' grade '+t.side+' tryouts</span></a>';
    var W=H.teams.filter(function(x){return x.pics.length}),i=W.indexOf(t),a=W[(i+W.length-1)%W.length],b=W[(i+1)%W.length],sh=function(n){return n.replace('Wylder, Corwin &amp; Kelly','WCK').replace('Wylder, Corwin & Kelly','WCK')};
    $('pn').innerHTML='<a class="tape white" href="'+a.id+'.html"><span>'+sh(a.name)+'</span></a><a class="tape white" href="'+b.id+'.html"><span>'+sh(b.name)+'</span></a>';
  }

  /* ---------- tryouts ---------- */
  var fi=$('finder');
  if(fi){
    var st={who:'',g:0,bn:false,days:{}},pk=$('picker'),fr=$('form'),fresh=guard(pk),q=new URLSearchParams(location.search),jr=$('jersey');
    var X='<svg viewBox="0 0 200 200" aria-hidden="true"><use href="#tape-x"/></svg>';
    var past=function(){return new Date(2026,11,13,23,59)<new Date()};
    var draw=function(focus){
      var h='',w=who(st.who),tr=st.g&&trys(st.who,st.g);
      if(!st.g){
        h='<h2>Who is it for?</h2><div class="pick2"><button class="tape" type="button" data-w="girls" aria-pressed="'+(st.who==='girls')+'">A girl</button><button class="tape" type="button" data-w="boys" aria-pressed="'+(st.who==='boys')+'">A boy</button></div>';
        if(st.who){h+='<h2>'+w.His+' grade now?</h2><div class="pick">';for(var i=3;i<=(st.who==='girls'?11:8);i++)h+='<button class="tape" type="button" data-g="'+i+'">'+nth(i)+'</button>';h+='</div>'}
        else h+='<p class="lead" style="margin:0">Girls, 3rd to 11th grade. Boys, 3rd to 8th. Pick one and you get the day, the time and the gym.</p>';
      } else {
        var left=tr.days.filter(F.open),bn=st.who==='girls'&&st.g>=H.bn.from&&st.g<=H.bn.to;
        h='<div class="ans"><h2 tabindex="-1">'+nth(st.g)+' grade '+st.who+'</h2><button class="redo" type="button">Change that</button>';
        if(bn) h+='<div class="pick2 place"><button class="tape" type="button" data-p="0" aria-pressed="'+(!st.bn)+'">Peoria</button><button class="tape" type="button" data-p="1" aria-pressed="'+st.bn+'">Bloomington /&#8203;Normal</button></div>';
        if(st.bn){
          h+='<p><b>'+(past()?'That tryout was Sunday, December 13':'Sunday, December 13')+'</b>, '+H.bn.t+', at '+H.bn.gym+', '+H.bn.street+', '+H.bn.city+'.</p>'+(past()?'<p>Missed it? Tell Riley. If you still want in, she says to email her.</p>':'')+'<p>Steve Wood coaches this group. They practice in Bloomington/Normal and play mostly close to home.</p>';
        } else if(!left.length) h+='<p>Those tryouts are done. Tell Riley and she&rsquo;ll work '+w.her+' in to another one.</p>';
        else {
          h+=left.map(function(d){return '<label class="dayrow"><input type="checkbox" value="'+d.d+'"'+(st.days[d.d]===false?'':' checked')+'><span class="bx">'+X+'</span><span><b>'+F.week(d.d)+'</b><small>'+d.t+'</small></span></label>'}).join('');
          h+='<p>'+(left.length>1?'One day is fine. Both days help '+w.her+' get placed on the right team. Untape one if you can&rsquo;t make it.':'It&rsquo;s one day for this group.')+'</p>';
          h+='<p><b>'+H.gym.name+'</b><br><a href="https://www.google.com/maps/search/?api=1&amp;query=Lakeview+Recreation+Center+1013+W+Lake+Ave+Peoria+IL" rel="noopener">'+H.gym.street+', Peoria, Illinois '+H.gym.zip+'</a><br>'+tr.checkin+' It&rsquo;s '+H.fee+'.</p>';
          if(st.who==='girls'&&st.g>=9) h+='<p>High school girls can also fill in the free player interest form. It asks for her school team&rsquo;s schedule, so there&rsquo;s a line for it below.</p>';
        }
        h+='</div>';
      }
      pk.innerHTML=h; jr.innerHTML=st.g?F.shirt(st.g):''; jr.hidden=!st.g; $('tx').style.visibility=''; fresh(); form();
      if(focus){var f=pk.querySelector('.ans h2')||pk.querySelector('[data-g]');if(f)f.focus({preventScroll:true})}
      pk.querySelectorAll('[data-w]').forEach(function(b){b.onclick=function(){st.who=b.getAttribute('data-w');draw(1)}});
      pk.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){st.g=+b.getAttribute('data-g');st.bn=false;st.days={};draw(1);var y=pk.getBoundingClientRect().top;if(y<0)fi.scrollIntoView()}});
      pk.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){st.bn=b.getAttribute('data-p')==='1';draw()}});
      pk.querySelectorAll('.dayrow input').forEach(function(b){b.onchange=function(){st.days[b.value]=b.checked;form()}});
      var r=pk.querySelector('.redo');if(r)r.onclick=function(){st.g=0;st.who='';draw()};
    };
    var chosen=function(){var tr=trys(st.who,st.g);return tr.days.filter(F.open).filter(function(d){return st.days[d.d]!==false})};
    var form=function(){
      var ti=$('ft'),bt=$('fb'),w=who(st.who),sub=$('fs'),sc=$('school-sched');
      if($('sent').hidden===false){$('sent').hidden=true;fr.hidden=false}
      $('err').hidden=true; sc.hidden=!(st.who==='girls'&&st.g>=9);
      if(!st.g){ti.innerHTML='Save a spot';sub.innerHTML='Pick girl or boy and the grade first. Then this takes a minute.';bt.textContent='Save the spot';return}
      var c=chosen(),miss=st.bn&&past()||!trys(st.who,st.g).days.some(F.open);
      ti.innerHTML=miss?'Tell Riley':'Save '+w.poss+' spot';
      sub.innerHTML=nth(st.g)+' grade '+st.who+', '+(miss?(st.bn?'Bloomington/Normal':'next chance'):(st.bn?'December 13':(c.length?c.map(function(d){return F.day(d.d)}).join(' and '):'no day picked yet')))+'.';
      bt.textContent=miss?'Ask about a spot':'Save '+w.poss+' spot';
    };
    fr.onsubmit=function(e){
      e.preventDefault();var er=$('err'),m='';
      if(!st.g) m='Pick girl or boy and the grade first.';
      else if(!st.bn&&trys(st.who,st.g).days.some(F.open)&&!chosen().length) m='Tape at least one day.';
      else if(!fr.player.value.trim()||!fr.parent.value.trim()||!fr.reach.value.trim()) m='We need the player&rsquo;s name, your name and a way to reach you.';
      else if(!reach(fr.reach.value)) m='That doesn&rsquo;t look like a phone number or an email. Check it?';
      if(m){er.innerHTML=m;er.hidden=false;if(!st.g)pk.scrollIntoView({block:'start'});return}
      var se=$('sent');se.innerHTML=F.shirt(st.g)+'<div><h2 tabindex="-1">That&rsquo;s all it takes</h2><p>This is a sample site, so nothing was sent. On the real one it goes straight to Riley.</p></div>';
      fr.reset();fr.hidden=true;se.hidden=false;se.querySelector('h2').focus({preventScroll:true});var r=se.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)se.scrollIntoView({block:'center'});
    };
    var qw=q.get('who'),qg=+q.get('grade');
    if(qw==='girls'||qw==='boys'){st.who=qw;if(qg>=3&&qg<=(qw==='girls'?11:8))st.g=qg}
    draw(); $('spotx').onclick=function(){if(st.g)return;pk.scrollIntoView({block:'nearest'});var b=pk.querySelector(st.who?'[data-g]':'[data-w]');if(b)b.focus()};
    /* the same thing as a list */
    var li=function(t){return '<li><b>'+nth(t.from)+' to '+nth(t.to)+' grade</b>'+t.days.map(function(d){return '<span>'+F.week(d.d).replace(/<[^>]*>/g,'')+', '+d.t+'</span>'}).join('')+'<span>'+t.checkin+'</span></li>'};
    ['girls','boys'].forEach(function(s){$('l-'+s).innerHTML=H.tryouts.filter(function(t){return t.who===s}).sort(function(a,b){return a.from-b.from}).map(li).join('')+(s==='girls'?'<li><b>6th and 7th, Bloomington/Normal</b><span>Sunday, December 13, '+H.bn.t+(past()?'. Already held.':'')+'</span><span>'+H.bn.gym+', '+H.bn.street+', Normal. Coach Steve Wood. Missed it? <a href="mailto:'+H.contact.email+'">Email Riley</a>.</span></li>':'')});
  }

  /* ---------- college list ---------- */
  if($('sideline')){
    var S={},K;H.college.forEach(function(c){(S[c[1]]=S[c[1]]||[]).push(c)});
    K=Object.keys(S).sort(function(a,b){return S[b].length-S[a].length||(a<b?-1:1)});
    var sel=$('hs'),sl=$('sideline'),all=$('hsn').textContent,put=function(k){
      sl.className='sideline wood'+(k?' one':'');
      sl.innerHTML=(k?[k]:K).map(function(n){return '<section class="hs"><h3>'+n+'</h3><ul>'+S[n].map(function(c){return '<li><span><b>'+esc(c[0])+'</b><em>'+c[2]+'</em><small>'+c[3].join(', then ')+(c[4]?' ('+c[4]+')':'')+(c[5]?'. '+({3:'Three',4:'Four',5:'Five',6:'Six',8:'Eight'})[c[5]]+' years with us':'')+'</small></span></li>'}).join('')+'</ul></section>'}).join('')};
    sel.innerHTML='<option value="">All 44 schools</option>'+K.slice().sort().map(function(k){return '<option>'+k+'</option>'}).join('');
    sel.onchange=function(){var k=sel.value,n=k?S[k].length:0;put(k);$('jade').hidden=!!k;$('hsn').textContent=k?k+': '+n+(n===1?' name.':' names.')+' The year is high school graduation.':all}; put('');
    $('faces').innerHTML=['Kiarra Kilgore','Mya Wardle','Kaitlin Cassidy','Olivia Corson','Jayce Privia','Julia Mingus','Allison Wheeler','Hannah West','Ellie VanMeenen','Abbie Ackers','Mae Herman'].map(function(n){var c=H.college.filter(function(c){return c[0]===n})[0];
      return '<figure><img src="img/p/a-'+c[6]+'.webp" width="720" height="720" loading="lazy" alt="'+n+' in her black HEART jersey"><figcaption><b>'+n+'</b>'+c[1]+', '+c[2]+'<br>'+c[3].join(', then ')+(H.alumniNotes[n]?'<br>'+H.alumniNotes[n]:'')+'</figcaption></figure>'}).join('');
  }

  /* ---------- for college coaches ---------- */
  if($('chart')){
    var P={};
    H.teams.filter(function(t){return t.age>=15}).forEach(function(t){t.roster.forEach(function(r){var y=+r[4];if((y!==2027&&y!==2028)||/\.$/.test(r[1]))return;var n=r[1]==='Izzie Khoury'?'Isabel Khoury':r[1];if(!P[n])P[n]={n:n,p:r[3],y:y,s:r[5]}})});
    var last=function(p){return p.n.replace(/^\S+ /,'')},all=Object.keys(P).map(function(k){return P[k]}).sort(function(a,b){return a.y-b.y||(last(a)<last(b)?-1:last(a)>last(b)?1:a.n<b.n?-1:1)});
    var fl={all:function(){return 1},'2027':function(p){return p.y===2027},'2028':function(p){return p.y===2028},guards:function(p){return /G/.test(p.p)},forwards:function(p){return /F|C/.test(p.p)}};
    var show=function(k){var l=all.filter(fl[k]),y=0;$('chart').innerHTML=l.map(function(p){var h=p.y===y?'':'<li class="cls"><h2>Class of '+(y=p.y)+'</h2></li>';return h+'<li><div class="bar"><b>'+p.n+'</b><i>'+p.p+'</i></div><small>'+p.s+'</small></li>'}).join('');
      $('count').textContent=l.length+(k==='all'?' players in the classes of 2027 and 2028.':k==='2027'?' seniors, class of 2027.':k==='2028'?' juniors, class of 2028.':' '+k+'.');
      D.querySelectorAll('.filt [data-k]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-k')===k)})};
    D.querySelectorAll('.filt [data-k]').forEach(function(b){b.onclick=function(){show(b.getAttribute('data-k'))}}); show('all');
  }

  /* ---------- what we've won ---------- */
  if($('years')){
    var wl=function(l){return '<ul>'+l.map(function(w){return '<li><b>'+w[0]+'</b>'+w[1]+'</li>'}).join('')+'</ul>'};
    $('years').innerHTML=H.titles.map(function(y){return '<section class="yr'+(y.pic?' has':'')+'"><h2>'+y.y+'</h2>'+(y.pic?'<figure><img src="'+y.pic[0]+'" width="'+y.pic[1]+'" height="'+y.pic[2]+'" loading="lazy" alt="'+y.pic[3]+'"><figcaption>'+y.pic[3]+'</figcaption></figure>':'')+wl(y.w)+'</section>'}).join('')+'<section class="yr"><h2>Also</h2>'+wl(H.titlesNoYear)+'</section>';
    $('wk').innerHTML=H.weekend.map(function(w){return '<li'+(w[2]===2?' class="two"':'')+'><i>'+(w[2]===2?'2nd':'1st')+'</i><div><b>'+w[0]+'</b><span>'+w[1]+'</span></div></li>'}).join('');
  }

  /* ---------- media day ---------- */
  var ps=D.querySelectorAll('.pics .open');
  if(ps.length){
    var lb,at=0,srcs=[].map.call(ps,function(b){var i=b.querySelector('img');return [i.getAttribute('src'),i.alt]});
    var show2=function(){lb.querySelector('img').src=srcs[at][0];lb.querySelector('img').alt=srcs[at][1]},shut=function(){if(lb){lb.remove();lb=null;D.documentElement.classList.remove('locked');ps[at].focus({preventScroll:true})}},
      close=function(){if(lb)history.back()}; /* the phone's own back button closes the photo too */
    addEventListener('popstate',shut);
    ps.forEach(function(b,i){b.onclick=function(){if(lb)return;at=i;lb=D.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Photo');lb.innerHTML='<img alt=""><button class="tape white pv" type="button">Back</button><button class="tape red" type="button">Close</button><button class="tape white nx" type="button">Next</button>';D.body.appendChild(lb);history.pushState({photo:1},'');D.documentElement.classList.add('locked');show2();
      lb.querySelector('.pv').onclick=function(){at=(at+srcs.length-1)%srcs.length;show2()};lb.querySelector('.nx').onclick=function(){at=(at+1)%srcs.length;show2()};lb.querySelector('.red').onclick=close;lb.querySelector('.red').focus({preventScroll:true})}});
    D.addEventListener('keydown',function(e){if(!lb)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')lb.querySelector('.nx').click();if(e.key==='ArrowLeft')lb.querySelector('.pv').click()});
  }

  /* ---------- fees and the season ---------- */
  if($('fees')) $('fees').innerHTML=H.fees.map(function(f){return '<li><b>'+f.p+'</b><span>'+f.t+'</span><small>'+f.s+'</small></li>'}).join('');
  /* the season is tape on the floor: an X for each tryout, then one strip for each thing, as long as it lasts */
  if($('plan')){
    var se={who:'girls',g:6},MN=['January','February','March','April','May','June','July'],Z=H.season,plan=function(){
      var w=who(se.who),mx=se.who==='girls'?11:8;if(se.g>mx)se.g=mx;var g=se.g,girl=se.who==='girls',tr=trys(se.who,g),
        at=function(d){var a=d.split('-');return a[1]-1+(a[2]-1)/31},first=at(tr.days[0].d),last=at(tr.days[tr.days.length-1].d),
        from=Math.floor(first),end=g<=4?6:6.5,n=Math.ceil(end)-from,pc=function(m){return ((m-from)/n*100).toFixed(2)},
        fill=function(t){return t.replace('{she}',w.she).replace('{She}',w.She).replace('{His}',w.His)},
        lane=function(name,a,b,cls,note,extra){var out=(b-a)<1.5,l=pc(a),late=l>50;
          return '<li><div class="run">'+(out?'<b class="by" style="right:'+(100-l)+'%">'+name+'</b>':'')+'<span class="tape '+cls+'" style="left:'+l+'%;width:'+(pc(b)-l).toFixed(2)+'%">'+(out?'':name)+'</span>'+(extra||'')+'</div><p style="'+(late?'text-align:right':'padding-left:'+l+'%')+'">'+note+'</p></li>'},
        dd=tr.days.map(function(d){return F.day(d.d)}).join(' and '),p0=Math.max(2,last+.12),h;
      $('gr').textContent=nth(g)+' grade';$('dn').disabled=g<=3;$('up').disabled=g>=mx;
      D.querySelectorAll('[data-s]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-s')===se.who)});
      h='<div class="mo">'+MN.slice(from,from+n).map(function(m){return '<span>'+m+'</span>'}).join('')+'</div><ul>';
      /* every X stays inside the month of its own date, as near to the day as it fits; two in one month share the column */
      var mo=tr.days.map(function(d){return Math.floor(at(d.d))}),two=mo.length>1&&mo[0]===mo[1],
        xl=tr.days.map(function(d,k){var c=mo[k]-from,before=two?k:0,after=two?mo.length-1-k:0;
          return 'clamp(var(--c)*'+c+' + var(--g) + (var(--s) + var(--g))*'+before+', var(--c)*'+(at(d.d)-from).toFixed(3)+' - var(--s)/2, var(--c)*'+(c+1)+' - 3px - var(--g) - var(--s) - (var(--s) + var(--g))*'+after+')'});
      h+='<li class="xs'+(two?' two':'')+'"><div class="run">'+xl.map(function(l){return '<svg viewBox="0 0 200 200" aria-hidden="true" style="left:'+l+'"><use href="#tape-x"/></svg>'}).join('')+'<b style="left:calc('+xl[xl.length-1]+' + var(--s) + var(--g))">Tryouts</b></div><p style="padding-left:'+xl[0]+'"><strong>'+dd+'.</strong> '+Z.picked+'</p></li>';
      h+=lane('Practice',p0,5,'',Z.practice,'<i class="bits" style="left:'+pc(5)+'%;width:'+(pc(end)-pc(5)).toFixed(2)+'%"></i>');
      if(girl&&g<=8) h+=lane('Skill Sessions',2,5,'white',fill(Z.skill));
      h+=lane('Tournaments',girl&&Z.from[g]?at(Z.from[g]):3,end,'red',Z.games+' '+fill(g<=4?Z.endJune:Z.endJuly));
      if(g<=7) h+=lane('Wardle Youth League',5,6,'',Z.wardle);
      $('plan').innerHTML=h+'</ul>';$('plan').style.setProperty('--n',n);
      $('mt').innerHTML='<span>'+nth(g)+' grade '+se.who+' tryouts</span>';$('mt').href='tryouts.html?who='+se.who+'&grade='+g};
    D.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){se.who=b.getAttribute('data-s');plan()}});
    $('dn').onclick=function(){se.g--;plan()};$('up').onclick=function(){se.g++;plan()};plan();
  }

  /* ---------- uniforms ---------- */
  if($('shirts')){
    var white=false,body='M50 13L83 4C104 14 136 14 157 4L190 13C183 48 185 86 221 113C218 170 216 250 218 331C170 350 70 350 22 331C24 250 22 170 19 113C55 86 57 48 50 13z';
    var side='<path fill="#e91921" d="M50 13C57 48 55 86 19 113C22 170 24 250 22 331C28 333.6 34 335.6 41.5 337.4C41 268 40 205 36 158C34.5 137 35 124 41 113C62 87 63 48 57.5 10.5z"/>';
    var both=side+'<g transform="matrix(-1 0 0 1 240 0)">'+side+'</g>',st=function(f,s){return 'text-anchor="middle" fill="'+f+'" stroke="'+s+'" paint-order="stroke" stroke-linejoin="round"'};
    var yoke=function(k,v){return '<defs><clipPath id="c'+k+'"><path d="'+body+'"/></clipPath><pattern id="p'+k+'" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate('+(k==='a'?36:36)+')"><path fill="#33343a" d="M0 0h7v4.2H0z"/></pattern><pattern id="q'+k+'" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-36)"><path fill="#33343a" d="M0 0h7v4.2H0z"/></pattern></defs><path fill="#f7f6f1" d="'+body+'"/><g clip-path="url(#c'+k+')"><path fill="url(#p'+k+')" d="M0 0H120V'+v+'L0 '+(v-88)+'z"/><path fill="url(#q'+k+')" d="M240 0H120V'+v+'L240 '+(v-88)+'z"/><path fill="#1b1b1e" d="M0 0H240V26L120 60L0 26z"/></g><path fill="none" stroke="#141416" stroke-width="2.5" d="'+body+'"/><path fill="none" stroke="#e91921" stroke-width="7" d="M53 14C60 48 58 88 22 114M187 14C180 48 182 88 218 114"/>'};
    var dr=function(){
      var n=(($('nm').value||'').trim()||'PLAYER').toUpperCase().slice(0,12),no=($('no').value||'').replace(/\D/g,'').slice(0,2)||'23',sz=Math.min(31,250/n.length);
      var V='<svg viewBox="0 0 240 350" role="img" aria-label="'+(white?'White':'Black')+' side, ';
      var fb,bb;
      if(!white){fb=F.shirt(no).replace(' id="num"','').replace('x="150" y="304" font-size="72"','x="150" y="300" font-size="74"');
        bb=V+'back"><path fill="#17171a" d="'+body+'"/>'+both+'<path fill="#e91921" d="M80 5L90 2.4C108 12 132 12 150 2.4L160 5C140 22 100 22 80 5z"/><text x="120" y="98" font-size="'+sz+'" stroke-width="4" '+st('#e91921','#f7f6f1')+'>'+esc(n)+'</text><text x="120" y="226" font-size="150" stroke-width="10" '+st('#e91921','#f7f6f1')+'>'+no+'</text></svg>';}
      else{fb=V+'front">'+yoke('a',150)+'<path fill="#0b0b0c" d="M86 6C104 14 136 14 154 6L120 66z"/><path fill="none" stroke="#e91921" stroke-width="9" d="M83 5C88 34 103 56 120 67C137 56 152 34 157 5"/><text x="120" y="134" font-size="76" stroke-width="7" '+st('#e91921','#f7f6f1')+'>HOI</text><text x="120" y="206" font-size="66" text-anchor="middle" fill="#e91921">'+no+'</text></svg>';
        bb=V+'back">'+yoke('b',132)+'<path fill="#e91921" d="M80 5L90 2.4C108 12 132 12 150 2.4L160 5C140 22 100 22 80 5z"/><text x="120" y="100" font-size="'+sz+'" stroke-width="7" '+st('#e91921','#f7f6f1')+'>'+esc(n)+'</text><text x="120" y="226" font-size="144" stroke-width="8" '+st('#e91921','#f7f6f1')+'>'+no+'</text></svg>';}
      $('shirts').innerHTML=fb+bb;$('turn').textContent=white?'Turn it back to black':'Turn it inside out';$('sidename').textContent=white?'White side, for home.':'Black side, for away.'};
    var gd=0,fl2=function(){if(performance.now()-gd<200)return;gd=performance.now();white=!white;dr()};
    $('turn').onclick=fl2;$('shirts').onclick=fl2;$('nm').oninput=dr;$('no').oninput=dr;dr();

    /* sizes: a black shirt lying flat with a strip of tape across it. It gets wider with the number, and the closest size gets taped */
    var fz={who:'girls',k:'jersey',v:17.5},BLANK='<svg viewBox="0 0 240 350" aria-hidden="true"><path fill="#17171a" d="'+body+'"/>'+both+'<path fill="#060607" d="M89 8C106 14.5 134 14.5 151 8L148 24L120 57L92 24z"/><path fill="#e91921" d="M80 5L90.5 2C95 25 105 43 120 55C135 43 145 25 149.5 2L160 5C155 34 141 56 120 71C99 56 85 34 80 5z"/></svg>',
      SHORTS='<svg viewBox="0 0 240 222" aria-hidden="true"><path fill="#17171a" d="M44 8C88 17 152 17 196 8L231 196C202 211 164 217 134 216L120 118L106 216C76 217 38 211 9 196z"/><path fill="#e91921" d="M44 8L57 10.4C48 78 36 142 27 203L9 196zM196 8L183 10.4C192 78 204 142 213 203L231 196z"/><path fill="#f7f6f1" d="M10.6 187C39 201 77 207 107.3 206L106.6 211C76 212 38 206 9.6 192zM229.4 187C201 201 163 207 132.7 206L133.4 211C164 212 202 206 230.4 192z"/><path fill="#e91921" d="M9.6 192C38 206 76 212 106.6 211L106 216C76 217 38 211 9 196zM230.4 192C202 206 164 212 133.4 211L134 216C164 217 202 211 231 196z"/><path fill="none" stroke="#3a3a40" stroke-width="2" d="M41 24C86 33 154 33 199 24M120 30V118"/></svg>';
    var fit=function(){
      var L=H.sizes[fz.who][fz.k],j=fz.k==='jersey',best=L.reduce(function(a,b){return Math.abs(b[1]-fz.v)<Math.abs(a[1]-fz.v)?b:a}),t=(fz.v-13)/16;
      D.querySelectorAll('[data-fs]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-fs')===fz.who)});
      D.querySelectorAll('[data-fk]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-fk')===fz.k)});
      $('fit-how').textContent=j?'Lay a jersey that fits flat on the floor. Measure straight across the chest.':'Lay a pair that fits flat on the floor. Measure straight across, hip to hip.';
      $('flat').className='flat k-'+fz.k;$('flat').innerHTML='<div class="gar" style="width:'+(62+t*38).toFixed(1)+'%">'+(j?BLANK:SHORTS)+'<span class="meas">'+fz.v+' in.</span></div>';
      $('inch').textContent=fz.v+' inches';$('less').disabled=fz.v<=13;$('more').disabled=fz.v>=29;
      $('fit-h').className='fit-h k-'+fz.k;$('fit-h').innerHTML='<span>Size</span>'+(j?'<span>Chest</span><span>Length</span>':'<span>Hips</span><span>Outer leg</span><span>Inner leg</span>');
      $('sizes').className='k-'+fz.k;$('sizes').innerHTML=L.map(function(r){return '<li><button type="button" data-v="'+r[1]+'"'+(r===best?' class="tape" aria-current="true"':'')+'>'+r.map(function(c){return '<span>'+c+'</span>'}).join('')+'</button></li>'}).join('')};
    D.querySelectorAll('[data-fs]').forEach(function(b){b.onclick=function(){fz.who=b.getAttribute('data-fs');fit()}});
    D.querySelectorAll('[data-fk]').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-fk');if(k!==fz.k){fz.k=k;fz.v=k==='jersey'?17.5:20}fit()}});
    var half=function(d){fz.v=Math.min(29,Math.max(13,Math.round((fz.v+d)*2)/2));fit()};
    $('less').onclick=function(){half(-.5)};$('more').onclick=function(){half(.5)};
    $('sizes').onclick=function(e){var b=e.target.closest('button');if(b){fz.v=+b.getAttribute('data-v');fit()}};
    fit();
  }

  /* ---------- contact ---------- */
  var cf=$('cform');
  if(cf) cf.onsubmit=function(e){e.preventDefault();var er=$('err');if(!cf.name.value.trim()||!cf.reach.value.trim()||!cf.msg.value.trim()){er.textContent='We need your name, a way to reach you, and your question.';er.hidden=false;return}
    if(!reach(cf.reach.value)){er.textContent='That doesn\u2019t look like a phone number or an email. Check it?';er.hidden=false;cf.reach.focus();return}
    cf.reset();cf.hidden=true;var s=$('sent');s.hidden=false;s.innerHTML=F.shirt('')+'<div><h2 tabindex="-1">Got it</h2><p>This is a sample site, so nothing was sent. On the real one Riley gets it in her email.</p></div>';s.querySelector('h2').focus({preventScroll:true});var r=s.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)s.scrollIntoView({block:'center'})};
})();
