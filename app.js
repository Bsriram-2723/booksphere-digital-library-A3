const books = [
  { id: 1, title: 'The Code Book', isbn: '9780385495325', author: 'Simon Singh', category: 'Technology', symbol: '</>', color: 'linear-gradient(145deg,#173b37,#73a78d)', rating: '4.8', desc: 'A lively journey through the history of codes and codebreaking, from ancient ciphers to modern cryptography.' },
  { id: 2, title: 'Clean Code', isbn: '9780132350884', author: 'Robert C. Martin', category: 'Technology', symbol: '{ }', color: 'linear-gradient(145deg,#263959,#6689b4)', rating: '4.7', desc: 'Practical principles and examples for writing readable, maintainable software.' },
  { id: 3, title: 'A Brief History of Time', isbn: '9780553380163', author: 'Stephen Hawking', category: 'Science', symbol: 'COSMOS', color: 'linear-gradient(145deg,#202447,#7669ae)', rating: '4.8', desc: 'An accessible exploration of the universe, space, time, and the ideas behind modern cosmology.' },
  { id: 4, title: 'The Selfish Gene', isbn: '9780199291151', author: 'Richard Dawkins', category: 'Science', symbol: 'DNA', color: 'linear-gradient(145deg,#285647,#75a58c)', rating: '4.5', desc: 'A well-known introduction to evolutionary biology and the gene-centered view of natural selection.' },
  { id: 5, title: 'Pride and Prejudice', isbn: '9780141439518', author: 'Jane Austen', category: 'Literature', symbol: 'P & P', color: 'linear-gradient(145deg,#733f51,#d48c92)', rating: '4.9', desc: 'A witty classic about family, first impressions, and finding understanding in Regency England.' },
  { id: 6, title: 'The Alchemist', isbn: '9780062315007', author: 'Paulo Coelho', category: 'Literature', symbol: '✧', color: 'linear-gradient(145deg,#8b5d32,#d6ac68)', rating: '4.6', desc: 'A young shepherd travels in search of treasure and discovers a story about purpose and possibility.' },
  { id: 7, title: 'Wings of Fire', isbn: '9788173711466', author: 'A. P. J. Abdul Kalam', category: 'History', symbol: 'WINGS', color: 'linear-gradient(145deg,#194a58,#68a3a3)', rating: '4.8', desc: 'The autobiography of A. P. J. Abdul Kalam, tracing his life, education, and work in Indian aerospace.' },
  { id: 8, title: 'India After Gandhi', isbn: '9780330505543', author: 'Ramachandra Guha', category: 'History', symbol: 'INDIA', color: 'linear-gradient(145deg,#65502b,#c7a75e)', rating: '4.7', desc: 'A comprehensive account of India as an independent nation and its complex modern history.' },
  { id: 9, title: 'The Pragmatic Programmer', isbn: '9780135957059', author: 'David Thomas & Andrew Hunt', category: 'Technology', symbol: '</>', color: 'linear-gradient(145deg,#294c48,#7d9e7b)', rating: '4.7', desc: 'A practical guide to software craft, problem-solving habits, and professional development.' },
  { id: 10, title: 'Cosmos', isbn: '9780345539434', author: 'Carl Sagan', category: 'Science', symbol: '✦', color: 'linear-gradient(145deg,#242d57,#6c93bd)', rating: '4.9', desc: 'A celebrated tour of scientific discovery and humanity’s place in the vast universe.' },
  { id: 11, title: 'The Guide', isbn: '9780140185478', author: 'R. K. Narayan', category: 'Literature', symbol: 'MALGUDI', color: 'linear-gradient(145deg,#476442,#b1a566)', rating: '4.4', desc: 'A charming novel set in fictional Malgudi, exploring identity, change, and an unexpected public role.' },
  { id: 12, title: 'The Discovery of India', isbn: '9780143031031', author: 'Jawaharlal Nehru', category: 'History', symbol: 'भारत', color: 'linear-gradient(145deg,#854c31,#d2a56b)', rating: '4.5', desc: 'A reflective history and cultural account of India, written during Nehru’s imprisonment.' },
  { id: 13, title: 'Sapiens: A Brief History of Humankind', isbn: '9780062316097', author: 'Yuval Noah Harari', category: 'History', symbol: 'HUMANITY', color: 'linear-gradient(145deg,#72543c,#d8ac70)', rating: '4.7', desc: 'A sweeping account of human history, from early hunter-gatherers to modern societies, exploring how shared ideas shaped civilization.' },
  { id: 14, title: 'Factfulness', isbn: '9781250107817', author: 'Hans Rosling, Ola Rosling & Anna Rosling Rönnlund', category: 'Science', symbol: 'DATA', color: 'linear-gradient(145deg,#175d72,#5bc4c0)', rating: '4.6', desc: 'A data-minded guide to understanding global trends and checking common assumptions about the world.' },
  { id: 15, title: 'Silent Spring', isbn: '9780618249060', author: 'Rachel Carson', category: 'Science', symbol: 'NATURE', color: 'linear-gradient(145deg,#315c3d,#9ab96b)', rating: '4.7', desc: 'A landmark work about pesticides, wildlife, and the connections between human activity and the natural environment.' },
  { id: 16, title: 'Introduction to Algorithms', isbn: '9780262046305', author: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest & Clifford Stein', category: 'Technology', symbol: 'ALGO', color: 'linear-gradient(145deg,#303f65,#8295c7)', rating: '4.8', desc: 'A comprehensive textbook covering algorithm design, data structures, analysis, and core ideas in computer science.' },
  { id: 17, title: 'Educated', isbn: '9780399590504', author: 'Tara Westover', category: 'Literature', symbol: 'LEARN', color: 'linear-gradient(145deg,#6c4057,#d18b9d)', rating: '4.7', desc: 'A memoir about education, family, and a young woman’s path from an isolated childhood to the world of learning.' },
  { id: 18, title: 'The Gene: An Intimate History', isbn: '9781476733500', author: 'Siddhartha Mukherjee', category: 'Science', symbol: 'GENE', color: 'linear-gradient(145deg,#365c61,#83b8ad)', rating: '4.8', desc: 'A lively history of genetics that follows discoveries about heredity and the evolving science of the gene.' },
  { id: 19, title: 'The Argumentative Indian', isbn: '9780312426026', author: 'Amartya Sen', category: 'History', symbol: 'IDEAS', color: 'linear-gradient(145deg,#624636,#c99569)', rating: '4.5', desc: 'A collection of essays on India’s intellectual traditions, public debate, history, identity, and democracy.' }
];

const $ = id => document.getElementById(id);
const grid = $('books');
const filters = $('filters');

let category = 'All';
let query = '';

const categories = ['All', ...new Set(books.map(book => book.category))];

function drawFilters() {
  filters.innerHTML = categories.map(item =>
    `<button class="filter ${item === category ? 'active' : ''}" data-cat="${item}">${item}</button>`
  ).join('');
}

function drawBooks() {
  const matches = books.filter(book =>
    (category === 'All' || book.category === category) &&
    `${book.title} ${book.author} ${book.category} ${book.desc}`
      .toLowerCase()
      .includes(query)
  );

  $('resultCount').textContent =
    `${matches.length} ${matches.length === 1 ? 'book' : 'books'}`;

  $('empty').hidden = matches.length > 0;

  grid.innerHTML = matches.map(book => `
    <article class="card">
      <div class="cover" style="--color:${book.color}">
        <img
          class="cover-image"
          src="https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg?default=false"
          alt="Cover of ${book.title}"
          loading="lazy"
          onload="this.parentElement.classList.add('has-cover')"
          onerror="this.remove()">
        <span>${book.symbol}</span>
      </div>
      <div class="card-cat">${book.category}</div>
      <h3>${book.title}</h3>
      <div class="author">${book.author}</div>
      <div class="card-bottom">
        <span>★ ${book.rating}</span>
        <button class="save" data-book="${book.id}">View details →</button>
      </div>
    </article>
  `).join('');
}

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-cat]');
  if (!button) return;

  category = button.dataset.cat;
  drawFilters();
  drawBooks();
});

$('search').addEventListener('input', event => {
  query = event.target.value.trim().toLowerCase();
  drawBooks();
});

$('clearSearch').onclick = () => {
  $('search').value = '';
  query = '';
  drawBooks();
};

function showBookPopup(book, label = 'BOOKSPHERE PICK') {
  $('bookDialogContent').innerHTML = `
    <div class="detail-cover" style="--cover:${book.color}">
      <img
        src="https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false"
        alt="Cover of ${book.title}"
        onerror="this.remove()">
      <span>${book.symbol}</span>
    </div>
    <div class="detail-info">
      <span class="detail-category">${book.category.toUpperCase()} · ${label}</span>
      <h2 id="bookDialogTitle">${book.title}</h2>
      <p class="detail-author">by ${book.author}</p>
      <div class="detail-rating">★ ${book.rating} <span>Reader rating</span></div>
      <p class="detail-description">${book.desc}</p>
      <div class="detail-note"><span>✦</span> A good book can open a new world.</div>
    </div>
  `;

  $('bookDialog').showModal();
}

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-book]');
  if (!button) return;

  const book = books.find(item => item.id === Number(button.dataset.book));
  showBookPopup(book);
});

const bookDialog = $('bookDialog');

$('closeBookDialog').addEventListener('click', () => bookDialog.close());

bookDialog.addEventListener('click', event => {
  if (event.target === bookDialog) bookDialog.close();
});

$('recommendBtn').onclick = () => {
  const interest = $('interest').value;
  const pool = books.filter(book =>
    interest === 'all' || book.category === interest
  );

  if (interest !== 'all') {
    localStorage.setItem('booksphere-interest', interest);
  }

  const book = pool[Math.floor(Math.random() * pool.length)];

  $('recResult').innerHTML = `
    <span class="rec-star">✳</span>
    <small>YOUR BOOKSPHERE PICK · ${book.category.toUpperCase()}</small>
    <p>${book.title}</p>
    <small>By ${book.author} · ★ ${book.rating}</small>
    <p class="rec-desc">${book.desc}</p>
  `;

  showBookPopup(book, 'RECOMMENDED FOR YOU');
};

const loginDialog = $('loginDialog');

$('loginOpen').onclick = $('heroLogin').onclick = () => {
  loginDialog.showModal();
};

$('closeLogin').onclick = () => loginDialog.close();

loginDialog.addEventListener('click', event => {
  if (event.target === loginDialog) loginDialog.close();
});

$('loginForm').addEventListener('submit', event => {
  event.preventDefault();

  const email = $('email').value;
  localStorage.setItem('booksphere-user', email);

  $('loginMessage').textContent =
    `Signed in on this device as ${email}. This is a front-end demo; connect a secure backend for real accounts.`;
  $('loginMessage').style.color = '#285844';

  setTimeout(() => loginDialog.close(), 1600);
});

const teammates = {
  vasavi: {
    name: 'Vasavi',
    roll: '26K61A4211',
    branch: 'CSM-A',
    photo: 'assets/vasavi.png',
    initial: 'V',
    theme: 'team-sun'
  },
  kusumanjali: {
    name: 'Kusumanjali',
    roll: '26K61A4212',
    branch: 'CSM-A',
    photo: 'assets/kusumanjali.png',
    initial: 'K',
    theme: 'team-lilac'
  },
  teja: {
    name: 'Teja',
    roll: '26K61A4213',
    branch: 'CSM-A',
    photo: 'assets/teja.png',
    initial: 'T',
    theme: 'team-blue'
  },
  sriram: {
    name: 'Sriram',
    roll: '26K61A4214',
    branch: 'CSM-A',
    photo: 'assets/sriram.png',
    initial: 'S',
    theme: 'team-green'
  },
  harshitha: {
    name: 'Harshitha',
    roll: '26K61A4215',
    branch: 'CSM-A',
    initial: 'H',
    theme: 'team-rose'
  }
};

const teamDialog = $('teamDialog');

document.querySelector('.team').addEventListener('click', event => {
  const card = event.target.closest('[data-person]');
  if (!card) return;

  const person = teammates[card.dataset.person];
  if (!person) return;

  $('teamDialogContent').innerHTML = `
    <div class="profile-content ${person.theme}">
      <div class="profile-banner">
        <div
          class="profile-portrait ${person.photo ? 'has-photo' : ''}"
          role="img"
          aria-label="${person.photo ? 'Photo of' : 'Decorative initial avatar for'} ${person.name}">
          ${person.photo
            ? `<img src="${person.photo}" alt="${person.name}">`
            : person.initial}
        </div>
      </div>
      <div class="profile-body">
        <span class="profile-kicker">BOOKSPHERE PROJECT TEAM</span>
        <h2 id="teamDialogName">${person.name}</h2>
        <p class="profile-roll">Roll number · ${person.roll}</p>
        ${person.branch
          ? `<span class="profile-branch">BRANCH · ${person.branch}</span>`
          : ''}
        <div class="profile-divider"></div>
        <p class="profile-description">
          ${person.name} is a member of the student team behind the BookSphere digital library project.
        </p>
        <span class="profile-tag"><span>✦</span> Project contributor</span>
      </div>
    </div>
  `;

  teamDialog.showModal();
});

$('closeTeamDialog').addEventListener('click', () => teamDialog.close());

teamDialog.addEventListener('click', event => {
  if (event.target === teamDialog) teamDialog.close();
});

const menu = $('menu');

menu.onclick = () => {
  document.querySelector('.top nav').classList.toggle('open');
};

document.querySelectorAll('.top nav a').forEach(link => {
  link.onclick = () => {
    document.querySelector('.top nav').classList.remove('open');
  };
});

drawFilters();
drawBooks();
