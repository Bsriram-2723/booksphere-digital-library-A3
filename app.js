const books = [
  { id: 1, title: 'The Code Book', author: 'Simon Singh', category: 'Technology', symbol: '</>', color: 'linear-gradient(145deg,#173b37,#73a78d)', rating: '4.8', desc: 'A lively journey through the history of codes and codebreaking, from ancient ciphers to modern cryptography.' },
  { id: 2, title: 'Clean Code', author: 'Robert C. Martin', category: 'Technology', symbol: '{ }', color: 'linear-gradient(145deg,#263959,#6689b4)', rating: '4.7', desc: 'Practical principles and examples for writing readable, maintainable software.' },
  { id: 3, title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', symbol: 'COSMOS', color: 'linear-gradient(145deg,#202447,#7669ae)', rating: '4.8', desc: 'An accessible exploration of the universe, space, time, and the ideas behind modern cosmology.' },
  { id: 4, title: 'The Selfish Gene', author: 'Richard Dawkins', category: 'Science', symbol: 'DNA', color: 'linear-gradient(145deg,#285647,#75a58c)', rating: '4.5', desc: 'A well-known introduction to evolutionary biology and the gene-centered view of natural selection.' },
  { id: 5, title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Literature', symbol: 'P & P', color: 'linear-gradient(145deg,#733f51,#d48c92)', rating: '4.9', desc: 'A witty classic about family, first impressions, and finding understanding in Regency England.' },
  { id: 6, title: 'The Alchemist', author: 'Paulo Coelho', category: 'Literature', symbol: '✧', color: 'linear-gradient(145deg,#8b5d32,#d6ac68)', rating: '4.6', desc: 'A young shepherd travels in search of treasure and discovers a story about purpose and possibility.' },
  { id: 7, title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam', category: 'History', symbol: 'WINGS', color: 'linear-gradient(145deg,#194a58,#68a3a3)', rating: '4.8', desc: 'The autobiography of A. P. J. Abdul Kalam, tracing his life, education, and work in Indian aerospace.' },
  { id: 8, title: 'India After Gandhi', author: 'Ramachandra Guha', category: 'History', symbol: 'INDIA', color: 'linear-gradient(145deg,#65502b,#c7a75e)', rating: '4.7', desc: 'A comprehensive account of India as an independent nation and its complex modern history.' },
  { id: 9, title: 'The Pragmatic Programmer', author: 'David Thomas & Andrew Hunt', category: 'Technology', symbol: '</>', color: 'linear-gradient(145deg,#294c48,#7d9e7b)', rating: '4.7', desc: 'A practical guide to software craft, problem-solving habits, and professional development.' },
  { id: 10, title: 'Cosmos', author: 'Carl Sagan', category: 'Science', symbol: '✦', color: 'linear-gradient(145deg,#242d57,#6c93bd)', rating: '4.9', desc: 'A celebrated tour of scientific discovery and humanity’s place in the vast universe.' },
  { id: 11, title: 'The Guide', author: 'R. K. Narayan', category: 'Literature', symbol: 'MALGUDI', color: 'linear-gradient(145deg,#476442,#b1a566)', rating: '4.4', desc: 'A charming novel set in fictional Malgudi, exploring identity, change, and an unexpected public role.' },
  { id: 12, title: 'The Discovery of India', author: 'Jawaharlal Nehru', category: 'History', symbol: 'भारत', color: 'linear-gradient(145deg,#854c31,#d2a56b)', rating: '4.5', desc: 'A reflective history and cultural account of India, written during Nehru’s imprisonment.' }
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

function draw() {
  const matches = books.filter(book =>
    (category === 'All' || book.category === category) &&
    `${book.title} ${book.author} ${book.category} ${book.desc}`.toLowerCase().includes(query)
  );

  $('resultCount').textContent = `${matches.length} ${matches.length === 1 ? 'book' : 'books'}`;
  $('empty').hidden = matches.length > 0;

  grid.innerHTML = matches.map(book => `
    <article class="card">
      <div class="cover" style="--color:${book.color}"><span>${book.symbol}</span></div>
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
  draw();
});

$('search').addEventListener('input', event => {
  query = event.target.value.trim().toLowerCase();
  draw();
});

$('clearSearch').onclick = () => {
  $('search').value = '';
  query = '';
  draw();
};

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-book]');
  if (!button) return;
  const book = books.find(item => item.id === Number(button.dataset.book));
  showToast(`${book.title} — ${book.desc}`);
});

$('recommendBtn').onclick = () => {
  const interest = $('interest').value;
  const pool = books.filter(book => interest === 'all' || book.category === interest);

  if (interest !== 'all') {
    localStorage.setItem('booksphere-interest', interest);
  }

  const book = pool[Math.floor(Math.random() * pool.length)];
  $('recResult').innerHTML = `
    <span class="rec-star">✳</span>
    <small>YOUR BOOKSPHERE PICK · ${book.category.toUpperCase()}</small>
    <p>${book.title}</p>
    <small>By ${book.author} · ★ ${book.rating}</small>
    <p>${book.desc}</p>
  `;
};

const dialog = $('loginDialog');

$('loginOpen').onclick = $('heroLogin').onclick = () => dialog.showModal();
$('closeLogin').onclick = () => dialog.close();

dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

$('loginForm').addEventListener('submit', event => {
  event.preventDefault();

  const email = $('email').value;
  localStorage.setItem('booksphere-user', email);

  $('loginMessage').textContent =
    `Signed in on this device as ${email}. This is a front-end demo; connect a secure backend for real accounts.`;
  $('loginMessage').style.color = '#285844';

  setTimeout(() => dialog.close(), 1600);
});

let toastTimer;

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
}

$('menu').onclick = () => document.querySelector('.top nav').classList.toggle('open');

document.querySelectorAll('.top nav a').forEach(link => {
  link.onclick = () => document.querySelector('.top nav').classList.remove('open');
});

drawFilters();
draw();
