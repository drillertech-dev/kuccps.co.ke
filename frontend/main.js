// main.js - handles fake login, demo data, menu toggles

// API base (can be changed to point to server). When running backend locally, set to ''
const API_BASE = '';

// Set footer years
document.addEventListener('DOMContentLoaded', ()=>{
  const y = new Date().getFullYear();
  ['year','year2','year3','year4'].forEach(id=>{const el=document.getElementById(id); if(el) el.textContent = y});

  // Attach login form
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const index = document.getElementById('indexNo').value.trim();
      const year = document.getElementById('kcseYear').value.trim();
      const pass = document.getElementById('password').value.trim();
      if(!index || !year || !pass){ alert('Please complete all fields'); return; }

      // Try API login first
      try{
        const res = await fetch(API_BASE + '/api/auth/login', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ index_no: index, password: pass })
        });
        if(res.ok){
          const data = await res.json();
          sessionStorage.setItem('token', data.token);
          sessionStorage.setItem('student_index', data.user.index_no);
          window.location.href = 'dashboard.html';
          return;
        } else {
          const err = await res.json().catch(()=>({}));
          // fallback to demo behavior below if API fails
          console.warn('API login failed', err);
        }
      }catch(e){
        console.warn('API unavailable, using demo login', e);
      }

      // Demo fallback
      sessionStorage.setItem('student_index', index);
      window.location.href = 'dashboard.html';
    });
  }

  // Populate dashboard if present
  const userIndexEl = document.getElementById('userIndex');
  if(userIndexEl){
    const idx = sessionStorage.getItem('student_index') || 'Student';
    userIndexEl.textContent = idx;

    const updates = [
      'Placement results release: Sept 15, 2025 (demo)',
      'New programs added to the catalog',
      'System maintenance: Sun 02:00 - 04:00'
    ];
    const ul = document.getElementById('updatesList');
    updates.forEach(u=>{const li=document.createElement('li'); li.textContent = u; ul.appendChild(li)});
  }

  // Populate programs table if present (tries API then falls back)
  const programsTableBody = document.querySelector('#programsTable tbody');
  if(programsTableBody){
    (async ()=>{
      try{
        const res = await fetch(API_BASE + '/api/programs');
        if(res.ok){ const json = await res.json(); populatePrograms(json.programs); return; }
      }catch(e){}
      const samplePrograms = [
        {name:'Bachelor of Commerce', code:'BCOM', req:'C+ (Mean Grade C+) with Math & English'},
        {name:'Bachelor of Science - Computer Science', code:'BSC-CS', req:'C+ including Math & Physics'},
        {name:'Diploma in Community Health', code:'DCH', req:'C- with Biology'},
        {name:'Bachelor of Education (Arts)', code:'BED-ARTS', req:'C(plain)'}
      ];
      populatePrograms(samplePrograms);
    })();
  }

  function populatePrograms(programs){
    const tbody = document.querySelector('#programsTable tbody');
    tbody.innerHTML = '';
    programs.forEach(p=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${p.name}</td><td>${p.code}</td><td>${p.min_requirements || p.req || p.minRequirements || ''}</td>`;
      tbody.appendChild(tr);
    });
  }

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name||!email||!message){ alert('Please fill all fields'); return; }
      // Try API
      try{
        const res = await fetch(API_BASE + '/api/contact', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({name,email,message})
        });
        if(res.ok){ alert('Message sent (demo). Thank you, ' + name + '!'); contactForm.reset(); return; }
      }catch(e){}
      alert('Message sent (demo). Thank you, ' + name + '!');
      contactForm.reset();
    });
  }

  // Logout buttons
  ['logoutBtn','logoutBtn2','logoutBtn3'].forEach(id=>{
    const btn = document.getElementById(id);
    if(btn) btn.addEventListener('click', ()=>{ sessionStorage.removeItem('student_index'); sessionStorage.removeItem('token'); window.location.href = 'index.html';});
  });

  // Mobile menu toggles
  ['mobileMenuBtn','mobileMenuBtn2','mobileMenuBtn3'].forEach(id=>{
    const btn = document.getElementById(id);
    if(btn) btn.addEventListener('click', ()=>{
      const sb = document.querySelector('.sidebar');
      if(sb) sb.style.display = sb.style.display === 'block' ? '' : 'block';
    });
  });
});
