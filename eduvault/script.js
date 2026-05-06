// ── Navigation Highlight ──
function highlightActiveNav() {
  let currentPage = window.location.pathname.split('/').pop();
  if (!currentPage || currentPage === '') {
    currentPage = 'index.html';
  }

 
  const navButtons = document.querySelectorAll('nav button');
  for (let i = 0; i < navButtons.length; i++) {
    const onClickCode = navButtons[i].getAttribute('onclick');
    if (onClickCode && onClickCode.includes(currentPage)) {
      navButtons[i].classList.add('active');
    }
  }
}

// ── color toggling ──
function toggleTheme() {

  let currentTheme = document.documentElement.getAttribute('data-theme');
  if (!currentTheme) {
    currentTheme = 'light';
  }

  let newTheme;
  if (currentTheme === 'dark') {
    newTheme = 'light';
  } else {
    newTheme = 'dark';
  }

  document.documentElement.setAttribute('data-theme', newTheme);
  
  localStorage.setItem('ev_theme', newTheme);
  
  updateThemeIcons(newTheme);
}

function updateThemeIcons(theme) {
 
  const btns = document.querySelectorAll('.theme-toggle-btn');
  
  for (let i = 0; i < btns.length; i++) {
    if (theme === 'dark') {
      btns[i].innerText = '☀️';
    } else {
      btns[i].innerText = '🌙';
    }
  }
}

// ── first page for name ──
function saveNameAndStart() {
  const nameInput = document.getElementById('user-name-input');
  if (nameInput) {
    const name = nameInput.value.trim() || 'Student';
    sessionStorage.setItem('ev_username', name);
    document.getElementById('welcome-overlay').style.display = 'none';
    displayGreeting();
  }
}

function displayGreeting() {
  const name = sessionStorage.getItem('ev_username');
  const greetingEl = document.getElementById('greeting');
  if (greetingEl && name) {
    greetingEl.innerText = 'Hi, ' + name + '! 👋';
  } else if (greetingEl) {
    greetingEl.innerText = '';
  }
}

document.addEventListener('DOMContentLoaded', function() {
  localStorage.removeItem('ev_username');
  
  // Theme Initialization
  let savedTheme = localStorage.getItem('ev_theme');
  
  // If they haven't saved a theme yet, default to light
  if (!savedTheme) {
    savedTheme = 'light';
  }
  
  // Apply the theme when the page loads
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcons(savedTheme);
  
  // Highlight the current page in the navigation bar
  highlightActiveNav();

  const overlay = document.getElementById('welcome-overlay');
  if (overlay) {
  
    sessionStorage.removeItem('ev_username');
    overlay.style.display = 'flex';
  }
  
  displayGreeting();
});

// market place listing 
var listings = JSON.parse(localStorage.getItem('ev_listings') || '[]');

function saveListing() {
  localStorage.setItem('ev_listings', JSON.stringify(listings));
}

function postListing() {
  var name    = document.getElementById('item-name').value.trim();
  var desc    = document.getElementById('item-desc').value.trim();
  var price   = document.getElementById('item-price').value.trim();
  var cond    = document.getElementById('item-condition').value;
  var hostel  = document.getElementById('item-hostel').value.trim();
  var contact = document.getElementById('item-contact').value.trim();

  if (!name || !price || !cond || !contact) {
    alert('Please fill in Item Name, Price, Condition, and Contact.');
    return;
  }

  listings.unshift({
    name: name,
    desc: desc,
    price: price,
    cond: cond,
    hostel: hostel,
    contact: contact,
    date: new Date().toLocaleDateString()
  });

  saveListing();
  renderListings();

  ['item-name', 'item-desc', 'item-price', 'item-hostel', 'item-contact'].forEach(function(id) {
    document.getElementById(id).value = '';
  });
  document.getElementById('item-condition').value = '';
}

function removeListing(i) {
  if (confirm('Remove this listing?')) {
    listings.splice(i, 1);
    saveListing();
    renderListings();
  }
}

function reportListing(i) {
  var reason = prompt('Why are you reporting this listing? (e.g. Fake item, Scam, Wrong Price, etc.)');
  if (reason !== null && reason.trim() !== '') {
    listings[i].reported = true;
    listings[i].reportReason = reason;
    saveListing();
    alert('Thank you. This listing has been reported for "' + reason + '" and will be reviewed by an administrator shortly.');
  }
}

function renderListings() {
  var c = document.getElementById('listings-container');
  if (!c) return;
  if (!listings.length) {
    c.innerHTML = '<p>No listings yet. Be the first to post!</p>';
    return;
  }

  c.innerHTML = listings.map(function(l, i) {
    return '<article>' +
      '<h3>' + l.name + '</h3>' +
      (l.desc ? '<p>' + l.desc + '</p>' : '') +
      '<p><small>' +
        '<kbd>₹' + l.price + '</kbd> ' +
        '<kbd>' + l.cond + '</kbd> ' +
        (l.hostel ? '<kbd>🏠 ' + l.hostel + '</kbd> ' : '') +
        '<kbd>📅 ' + l.date + '</kbd>' +
      '</small></p>' +
      '<div class="action-buttons">' +
        '<button onclick="alert(\'Contact: ' + l.contact + '\')">📞 Contact Seller</button>' +
        '<button onclick="removeListing(' + i + ')">✕ Remove</button>' +
        '<button onclick="reportListing(' + i + ')" style="background-color: transparent; border: 1px solid var(--border); color: #ef4444;" title="Report Listing">🚩</button>' +
      '</div>' +
    '</article>';
  }).join('');
}
// blog ka functions

var questions = JSON.parse(localStorage.getItem('ev_questions') || '[]');

function saveQ() {
  localStorage.setItem('ev_questions', JSON.stringify(questions));
}

function postQuestion() {
  var name = document.getElementById('q-name').value.trim() || 'Anonymous';
  var text = document.getElementById('q-text').value.trim();
  var cat  = document.getElementById('q-cat').value;
  var typeEl = document.getElementById('q-type');
  var type = typeEl ? typeEl.value : 'Question';

  if (!text) { alert('Please enter your post content.'); return; }

  questions.unshift({
    name: name,
    text: text,
    cat: cat,
    type: type,
    date: new Date().toLocaleDateString(),
    answers: [],
    likes: 0
  });

  saveQ();
  renderQuestions();
  document.getElementById('q-text').value = '';
  document.getElementById('q-name').value = '';
}

function postAnswer(qi) {
  var input    = document.getElementById('ans-' + qi);
  var nameInput = document.getElementById('ans-name-' + qi);
  var ans      = input.value.trim();
  var ansName  = nameInput.value.trim() || 'Anonymous';

  if (!ans) { alert('Please type an answer.'); return; }

  questions[qi].answers.push({
    name: ansName,
    text: ans,
    date: new Date().toLocaleDateString()
  });

  saveQ();
  renderQuestions();
}

function reportPost(qi) {
  var reason = prompt('Why are you reporting this post? (e.g. Spam, Offensive, etc.)');
  if (reason !== null && reason.trim() !== '') {
    questions[qi].reported = true;
    questions[qi].reportReason = reason;
    saveQ();
    alert('Thank you. This post has been reported for "' + reason + '" and will be reviewed by an administrator shortly.');
  }
}

function likePost(qi) {
  if (questions[qi].likes === undefined) {
    questions[qi].likes = 0;
  }
  questions[qi].likes += 1;
  saveQ();
  renderQuestions();
}

function renderQuestions() {
  var c = document.getElementById('questions-container');
  if (!c) return;
  if (!questions.length) {
    c.innerHTML = '<p>No posts yet. Start the conversation!</p>';
    return;
  }

  c.innerHTML = questions.map(function(q, i) {
    var answersHTML = q.answers.map(function(a) {
      return '<blockquote><strong>' + a.name + ':</strong> ' + a.text +
        ' <br><small>' + a.date + '</small></blockquote>';
    }).join('');

    var postType = q.type || 'Question';
    var typeIcon = '❓';
    if (postType === 'Suggestion') typeIcon = '💡';
    else if (postType === 'Announcement') typeIcon = '📢';
    else if (postType === 'Discussion') typeIcon = '💬';

    var likesCount = q.likes || 0;

    return '<article>' +
      '<h3 style="margin-top:0;">' + typeIcon + ' ' + q.text + '</h3>' +
      '<p><small>Posted by ' + q.name + ' · <span class="type-badge type-' + postType + '">' + postType + '</span> in ' + q.cat + ' · ' + q.date + '</small></p>' +
      answersHTML +
      '<div class="action-buttons">' +
        '<input type="text" id="ans-name-' + i + '" placeholder="Your name" class="ans-input-name">' +
        '<input type="text" id="ans-' + i + '" placeholder="Write a reply..." class="ans-input-text">' +
        '<button onclick="likePost(' + i + ')" style="background-color: transparent; border: 1px solid var(--border); color: var(--text);" title="Like Post">👍 ' + likesCount + '</button>' +
        '<button onclick="postAnswer(' + i + ')">Reply</button>' +
        '<button onclick="reportPost(' + i + ')" style="background-color: transparent; border: 1px solid var(--border); color: #ef4444;" title="Report Post">🚩</button>' +
      '</div>' +
    '</article>';
  }).join('');
}

// ── Init ──
renderListings();
renderQuestions();
