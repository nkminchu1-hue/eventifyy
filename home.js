/* ===================== HOME JS ===================== */
const COLORS=['linear-gradient(135deg,#4b2d8f,#7c5cbf)','linear-gradient(135deg,#c2185b,#e91e63)','linear-gradient(135deg,#1565c0,#42a5f5)','linear-gradient(135deg,#2e7d32,#66bb6a)','linear-gradient(135deg,#e65100,#ffa726)','linear-gradient(135deg,#4527a0,#9c27b0)'];
let curCat='all';

const ALL_EVENTS=[
  {id:'E1',tab:'events',type:'Birthday Party',emoji:'🎂',cat:'Events',city:'Bangalore',date:'2026-06-10',price:4500,desc:'A grand birthday celebration with decorations, catering, and entertainment.'},
  {id:'E2',tab:'events',type:'Marriage',emoji:'💍',cat:'Events',city:'Mumbai',date:'2026-07-15',price:25000,desc:'A beautiful wedding ceremony with all arrangements taken care of.'},
  {id:'E3',tab:'events',type:'Shop Opening',emoji:'🏪',cat:'Events',city:'Delhi',date:'2026-06-20',price:8000,desc:'Grand opening ceremony with decorations, guests, and press coverage.'},
  {id:'E4',tab:'events',type:'Concert',emoji:'🎵',cat:'Events',city:'Hyderabad',date:'2026-08-05',price:12000,desc:'Live music concert with top artists and professional sound setup.'},
  {id:'E5',tab:'events',type:'Corporate Event',emoji:'💼',cat:'Events',city:'Chennai',date:'2026-07-22',price:15000,desc:'Professional corporate gathering with presentations and networking.'},
  {id:'E6',tab:'events',type:'Baby Shower',emoji:'👶',cat:'Events',city:'Pune',date:'2026-06-28',price:3500,desc:'A warm baby shower celebration with games, gifts, and catering.'},
  {id:'S1',tab:'seminars',type:'Medical Seminar',emoji:'🏥',cat:'Seminars',city:'Mumbai',date:'2026-06-18',price:999,desc:'Latest advances in medicine and healthcare presented by top doctors.'},
  {id:'S2',tab:'seminars',type:'Coding & Tech',emoji:'💻',cat:'Seminars',city:'Bangalore',date:'2026-07-10',price:1299,desc:'Hands-on coding workshop covering Python, AI, and web development.'},
  {id:'S3',tab:'seminars',type:'Business Strategy',emoji:'📊',cat:'Seminars',city:'Delhi',date:'2026-08-12',price:1799,desc:'Strategic business insights from top CEOs and industry leaders.'},
  {id:'S4',tab:'seminars',type:'Finance & Investing',emoji:'💰',cat:'Seminars',city:'Ahmedabad',date:'2026-07-25',price:0,desc:'Free seminar on personal finance, stock markets, and investments.'},
  {id:'S5',tab:'seminars',type:'Leadership Masterclass',emoji:'🌟',cat:'Seminars',city:'Chennai',date:'2026-09-01',price:2499,desc:'Build leadership skills with top coaches and executives.'},
  {id:'S6',tab:'seminars',type:'Design & UX',emoji:'🎨',cat:'Seminars',city:'Bangalore',date:'2026-08-20',price:0,desc:'Free seminar on UI/UX design trends and best practices.'},
];

function initGreet(){
  const h=new Date().getHours();
  const g=document.getElementById('dbGreet');
  if(g) g.textContent=h<12?'Good Morning ☀️':h<17?'Good Afternoon 🌤️':'Good Evening 🌙';
  const u=getCurrentUser();
  if(u){
    const n=document.getElementById('dbName');
    const av=document.getElementById('dbAvatar');
    const np=document.getElementById('navUserPill');
    if(n) n.textContent=u.name;
    if(av) av.textContent=u.name.charAt(0).toUpperCase();
    if(np) np.textContent='👤 '+u.name.split(' ')[0];
  }
}

function renderFeatured(){
  const track=document.getElementById('featTrack');
  const dotsEl=document.getElementById('featDots');
  if(!track) return;
  const items=ALL_EVENTS.slice(0,5);
  track.innerHTML=items.map((ev,i)=>{
    const free=ev.price===0;
    const d=new Date(ev.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
    return`<div class="feat-card" style="background:${COLORS[i%COLORS.length]}" onclick="window.location.href='booking.html'">
      <div class="feat-bg">${ev.emoji}</div>
      <div class="feat-top"><span class="feat-cat">${ev.cat}</span><div class="feat-bm">🔖</div></div>
      <div class="feat-title">${ev.type}</div>
      <div class="feat-meta"><span class="feat-mi">📅 ${d}</span><span class="feat-mi">📍 ${ev.city}</span><span class="feat-price">${free?'FREE':'₹'+ev.price.toLocaleString()}</span></div>
    </div>`;
  }).join('');
  if(dotsEl){
    dotsEl.innerHTML=items.map((_,i)=>`<div class="dot${i===0?' active':''}" onclick="goSlide(${i})"></div>`).join('');
    track.addEventListener('scroll',()=>{
      const w=(track.querySelector('.feat-card')?.offsetWidth||260)+12;
      const idx=Math.round(track.scrollLeft/w);
      document.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('active',i===idx));
    });
  }
}

function goSlide(i){
  const t=document.getElementById('featTrack');
  const w=(t.querySelector('.feat-card')?.offsetWidth||260)+12;
  t.scrollTo({left:i*w,behavior:'smooth'});
}

function selCat(btn){
  document.querySelectorAll('.cat-pill').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  curCat=btn.dataset.cat;
  renderGrid();
}

function renderGrid(list){
  const grid=document.getElementById('eventsGrid');
  const title=document.getElementById('gridTitle');
  let data=list!=null?list:filterEvents();
  if(title) title.textContent=list!=null?'🔍 Search Results':curCat==='all'?'🔥 All Events':'🔥 '+curCat;
  grid.innerHTML=data.length?data.map(ev=>{
    const free=ev.price===0;
    const d=new Date(ev.date).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
    return`<div class="ev-card" onclick="window.location.href='booking.html'">
      <div class="ev-img" style="background:linear-gradient(135deg,#4b2d8f22,#7c5cbf22)">${ev.emoji}<span class="ev-cat">${ev.cat}</span></div>
      <div class="ev-body">
        <div class="ev-title">${ev.type}</div>
        <div class="ev-meta">📅 ${d} · 📍 ${ev.city}</div>
        <div class="ev-foot"><span class="ev-price${free?' free':''}">${free?'FREE':'₹'+ev.price.toLocaleString()}</span><button class="ev-btn">Book Now</button></div>
      </div>
    </div>`;
  }).join(''):`<p class="no-results">No events found.</p>`;
}

function filterEvents(){
  if(curCat==='all') return ALL_EVENTS;
  if(curCat==='Events') return ALL_EVENTS.filter(e=>e.tab==='events');
  if(curCat==='Seminars') return ALL_EVENTS.filter(e=>e.tab==='seminars');
  if(curCat==='Free') return ALL_EVENTS.filter(e=>e.price===0);
  return ALL_EVENTS.filter(e=>e.cat===curCat);
}

function doSearch(v){
  const title=document.getElementById('gridTitle');
  const clearBtn=document.getElementById('searchClear');
  if(!v.trim()){
    renderGrid();
    if(clearBtn) clearBtn.style.display='none';
    return;
  }
  if(clearBtn) clearBtn.style.display='flex';
  const q=v.toLowerCase();
  const results=ALL_EVENTS.filter(e=>
    e.type.toLowerCase().includes(q)||
    e.city.toLowerCase().includes(q)||
    e.cat.toLowerCase().includes(q)||
    (e.desc&&e.desc.toLowerCase().includes(q))
  );
  if(title) title.textContent=`🔍 "${v}" — ${results.length} result${results.length!==1?'s':''}`;
  const grid=document.getElementById('eventsGrid');
  grid.innerHTML=results.length?results.map(ev=>{
    const free=ev.price===0;
    const d=new Date(ev.date).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
    return`<div class="ev-card" onclick="window.location.href='booking.html'">
      <div class="ev-img" style="background:linear-gradient(135deg,#4b2d8f22,#7c5cbf22)">${ev.emoji}<span class="ev-cat">${ev.cat}</span></div>
      <div class="ev-body">
        <div class="ev-title">${ev.type}</div>
        <div class="ev-meta">📅 ${d} · 📍 ${ev.city}</div>
        <div class="ev-foot"><span class="ev-price${free?' free':''}">${free?'FREE':'₹'+ev.price.toLocaleString()}</span><button class="ev-btn">Book Now</button></div>
      </div>
    </div>`;
  }).join(''):`<p class="no-results">No results for "${v}".<br><span style="font-size:11px">Try a different city or event type</span></p>`;
}

function clearSearch(){
  const inp=document.getElementById('searchInput');
  if(inp){ inp.value=''; doSearch(''); }
}

function initNotifications(){
  // Show unread count based on upcoming bookings
  const dot=document.getElementById('notifDot');
  const panel=document.getElementById('notifPanel');
  if(!dot||!panel) return;
  const u=getCurrentUser();
  const bookings=u?JSON.parse(localStorage.getItem('ev_bookings_'+u.email)||'[]'):[];
  const upcoming=bookings.filter(b=>b.status==='Confirmed');
  const count=upcoming.length+2; // +2 for system notifications
  dot.textContent=count>9?'9+':count;
  dot.style.display=count>0?'flex':'none';

  const msgs=[
    {icon:'🎉',title:'Welcome to Eventify!',sub:'Discover amazing events near you',time:'Just now'},
    {icon:'🔥',title:'New Events Added',sub:'16+ events available in your area',time:'2h ago'},
    ...upcoming.slice(0,3).map(b=>({
      icon:b.emoji||'🎟️',
      title:'Upcoming: '+b.type,
      sub:'📅 '+new Date(b.date+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'})+' · 📍 '+b.city,
      time:'Confirmed'
    }))
  ];

  panel.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 16px 10px">
      <span style="font-size:15px;font-weight:700;color:#1a1030">Notifications</span>
      <button onclick="closeNotif()" style="background:none;border:none;font-size:18px;cursor:pointer;color:#7a6fa0">✕</button>
    </div>
    ${msgs.map(m=>`
      <div style="display:flex;gap:12px;padding:12px 16px;border-bottom:1px solid #f0ebfa;align-items:flex-start">
        <div style="width:38px;height:38px;background:#f3eefb;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">${m.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:13px;font-weight:600;color:#1a1030">${m.title}</div>
          <div style="font-size:11px;color:#7a6fa0;margin-top:2px">${m.sub}</div>
        </div>
        <div style="font-size:10px;color:#b0a8cc;flex-shrink:0">${m.time}</div>
      </div>
    `).join('')}
    <div style="padding:12px 16px">
      <button onclick="closeNotif()" style="width:100%;padding:10px;background:#f3eefb;border:none;border-radius:10px;color:#4b2d8f;font-size:13px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif">Mark all as read</button>
    </div>
  `;
}

function toggleNotif(){
  const panel=document.getElementById('notifPanel');
  const overlay=document.getElementById('notifOverlay');
  panel.classList.toggle('open');
  overlay.classList.toggle('open');
}
function closeNotif(){
  document.getElementById('notifPanel').classList.remove('open');
  document.getElementById('notifOverlay').classList.remove('open');
  // hide dot after reading
  const dot=document.getElementById('notifDot');
  if(dot) dot.style.display='none';
}

document.addEventListener('DOMContentLoaded',()=>{initGreet();renderFeatured();renderGrid();initNotifications();});
