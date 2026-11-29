let claimedCount = 0, footerTimer;
const el = id => document.getElementById(id);

// 1. Filter Workshops by Track
function filterEvents(track, clickedBtn) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  clickedBtn.classList.add('active');
  document.querySelectorAll('#events .card').forEach(card => {
    card.style.display = track === 'all' || card.classList.contains(track) ? 'flex' : 'none';
  });
}

// 2. Claim a Seat (duplicate-safe)
function registerEvent(title, schedule, btn) {
  if (btn.classList.contains('claimed')) return;
  const passList = el('pass-list');
  if (claimedCount === 0) passList.innerHTML = '';

  const li = document.createElement('li');
  li.innerHTML = `<strong></strong><span></span>`;
  li.firstElementChild.textContent = title;
  li.lastElementChild.textContent = schedule;
  passList.appendChild(li);

  btn.textContent = '✓ Seat Claimed';
  btn.classList.add('claimed');
  btn.disabled = true;
  el('seat-count').textContent = ++claimedCount;
  el('reset-btn').disabled = false;
}

// 3. Reset All Passes
function resetPasses() {
  el('pass-list').innerHTML = '<li class="empty-msg">No seats claimed yet. Select "+ Claim Seat" on any workshop above.</li>';
  document.querySelectorAll('#events .join-btn').forEach(btn => {
    btn.textContent = '+ Claim Seat';
    btn.classList.remove('claimed');
    btn.disabled = false;
  });
  claimedCount = 0;
  el('seat-count').textContent = '0';
  el('reset-btn').disabled = true;
}

// 4. Student Query Modal
function openQueryModal() {
  el('form-status').hidden = true;
  el('query-modal').hidden = false;
  el('query-modal').querySelector('input[name="name"]').focus();
}

function closeQueryModal() {
  el('query-modal').hidden = true;
}

function submitQuery(event) {
  event.preventDefault();
  const form = event.target, status = el('form-status');
  status.textContent = `Thanks, ${form.elements.name.value.trim()}! Your query has been submitted to CodeForge.`;
  status.hidden = false;
  form.reset();
}

el('query-modal').addEventListener('click', e => e.target.id === 'query-modal' && closeQueryModal());
document.addEventListener('keydown', e => e.key === 'Escape' && closeQueryModal());

// 5. Smooth Navigation for 'My Passes' & 'Connect'
document.querySelectorAll('a[href="#passes"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    el('passes').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

document.querySelector('a[href="#contact"]').addEventListener('click', e => {
  e.preventDefault();
  const footer = el('contact');
  footer.scrollIntoView({ behavior: 'smooth', block: 'end' });
  footer.classList.remove('highlight');
  void footer.offsetWidth;
  footer.classList.add('highlight');
  clearTimeout(footerTimer);
  footerTimer = setTimeout(() => footer.classList.remove('highlight'), 1500);
});
