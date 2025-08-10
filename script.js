
const GAMES = [
  "Dream League", "Fortnite", "Clash Royale", "PUBG Mobile", "Apex Legends",
  "Roblox", "Among Us", "Minecraft", "Call of Duty", "FIFA", "Rocket League",
  "Genshin Impact", "Brawl Stars", "Candy Crush", "League of Legends",
  "DOTA 2", "Mobile Legends", "Hearthstone", "Pokemon GO", "Valorant"
];

// Populate grid
const grid = document.getElementById('gamesGrid');
GAMES.forEach((g, i) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="reward-label">REWARD</div>
    <div class="logo"><img src="assets/logo_${i+1}.svg" alt="${g} logo" style="max-width:100%;height:64px"></div>
    <h4>${g}</h4>
  `;
  card.addEventListener('click', ()=> openModal(g));
  grid.appendChild(card);
});

// Visitor counter
let visitorCountEl = document.getElementById('visitorCount');
function updateVisitors(){
  const v = Math.floor(1000 + Math.random()*8000);
  visitorCountEl.textContent = v;
}
updateVisitors();
setInterval(updateVisitors, 5000);

// Popups
const popups = document.getElementById('popups');
const fakeNames = ["Ben","Lina","Carlos","Maya","Noah","Ava","Liam","Zoe"];
function spawnPopup(){
  const msg = `${fakeNames[Math.floor(Math.random()*fakeNames.length)]} won ${Math.floor(100+Math.random()*5000)} coins`;
  const p = document.createElement('div');
  p.className='pop';
  p.textContent = msg;
  popups.appendChild(p);
  setTimeout(()=> p.remove(), 6000);
}
setInterval(spawnPopup, 5000);

// Modal logic
const modal = document.getElementById('flowModal');
const closeModal = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const rewardForm = document.getElementById('rewardForm');
const nextBtn = document.getElementById('nextBtn');
const amountsGrid = document.getElementById('amountsGrid');
const loadingScreen = document.getElementById('loadingScreen');
const offersBtn = document.getElementById('offersBtn');
const finalOfferBtn = document.getElementById('finalOfferBtn');
const completeScreen = document.getElementById('completeScreen');

let selectedAmount = null;
function openModal(game){
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
  modalTitle.textContent = `Get Free Reward — ${game} (Demo)`;
  // fill amounts depending on game (basic mapping)
  amountsGrid.innerHTML = '';
  const options = [100,500,1000,5000];
  options.forEach(n=>{
    const b = document.createElement('button');
    b.type='button';
    b.className='amount-btn';
    b.textContent = n;
    b.addEventListener('click', ()=> {
      document.querySelectorAll('.amount-btn').forEach(x=>x.classList.remove('active'));
      b.classList.add('active');
      selectedAmount = n;
    });
    amountsGrid.appendChild(b);
  });
  // show form, hide others
  rewardForm.classList.remove('hidden');
  loadingScreen.classList.add('hidden');
  completeScreen.classList.add('hidden');
}

closeModal.addEventListener('click', ()=> {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden','true');
});

// Next step -> show loading
nextBtn.addEventListener('click', ()=> {
  const username = document.getElementById('username').value.trim();
  if(!username){ alert('Enter a username for the demo'); return; }
  if(!selectedAmount){ alert('Choose an amount'); return; }
  rewardForm.classList.add('hidden');
  loadingScreen.classList.remove('hidden');
  // simulate progress
  let p = 0;
  const bar = document.getElementById('progressBar');
  const s1 = document.getElementById('step1');
  const s2 = document.getElementById('step2');
  const s3 = document.getElementById('step3');
  const interval = setInterval(()=> {
    p += Math.floor(5 + Math.random()*12);
    if(p>100) p=100;
    bar.style.width = p + '%';
    if(p>30) s1.classList.add('done');
    if(p>60) s2.classList.add('done');
    if(p>90) s3.classList.add('done');
    if(p>=100){
      clearInterval(interval);
      // show final buttons
      offersBtn.href = '#'; // placeholder: user should replace with their offers link
      offersBtn.textContent = 'Continue to Offers (Demo)';
      completeScreen.classList.remove('hidden');
      loadingScreen.classList.add('hidden');
    }
  }, 700);
});

// Offers button
offersBtn.addEventListener('click', (e)=> {
  e.preventDefault();
  alert('This is a demo. Replace the Continue to Offers link with your own offer link after downloading the ZIP.');
});

// finalOfferBtn (same)
finalOfferBtn.addEventListener('click', (e)=> {
  e.preventDefault();
  alert('This is a demo. Replace this link with your offer/linking system.');
});
