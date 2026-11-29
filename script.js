let claimedCount = 0;

// 1. Filter Workshops by Track (All / Web Dev / AI & Data)
function filterEvents(track, clickedButton) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  clickedButton.classList.add('active');

  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    if (track === 'all' || card.classList.contains(track)) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// 2. Claim a Seat & Prevent Duplicate Registration
function registerEvent(title, schedule, buttonElement) {
  // Prevent clicking the same workshop twice
  if (buttonElement.classList.contains('claimed')) {
    return;
  }

  const passList = document.getElementById('pass-list');

  // Remove empty placeholder on first registration
  if (claimedCount === 0) {
    passList.innerHTML = '';
  }

  // Add workshop to My Passes list
  const li = document.createElement('li');
  li.innerHTML = `<strong>${title}</strong> <span>${schedule}</span>`;
  passList.appendChild(li);

  // Update button state & counter
  buttonElement.innerText = '✓ Seat Claimed';
  buttonElement.classList.add('claimed');
  claimedCount++;
  document.getElementById('seat-count').innerText = claimedCount;
}

// 3. Reset All Passes
function resetPasses() {
  const passList = document.getElementById('pass-list');
  passList.innerHTML = '<li class="empty-msg">No seats claimed yet. Click "+ Claim Seat" on any workshop above!</li>';

  // Reset all buttons back to "+ Claim Seat"
  const joinButtons = document.querySelectorAll('.join-btn');
  joinButtons.forEach(btn => {
    btn.innerText = '+ Claim Seat';
    btn.classList.remove('claimed');
  });

  claimedCount = 0;
  document.getElementById('seat-count').innerText = '0';
}