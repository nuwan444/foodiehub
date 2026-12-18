let cart = 0;
const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

document.querySelectorAll('.add').forEach(button => {
  button.addEventListener('click', () => {
    cart++;
    cartCount.textContent = cart;
    showToast(`${button.dataset.name} added to cart!`);
  });
});

document.getElementById('cartBtn').addEventListener('click', () => {
  showToast(cart ? `Demo cart contains ${cart} item(s)` : 'Your cart is empty');
});

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    document.querySelectorAll('.food-card').forEach(card => {
      card.style.display = category === 'all' || card.dataset.category === category ? '' : 'none';
    });
  });
});

document.querySelectorAll('.favorite').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('liked');
    button.textContent = button.classList.contains('liked') ? '♥' : '♡';
  });
});

document.getElementById('searchToggle').addEventListener('click', () => {
  document.getElementById('searchWrap').classList.toggle('open');
  document.getElementById('searchInput').focus();
});
document.getElementById('closeSearch').addEventListener('click', () => {
  document.getElementById('searchWrap').classList.remove('open');
});
document.getElementById('searchInput').addEventListener('input', event => {
  const query = event.target.value.toLowerCase().trim();
  document.querySelectorAll('.food-card').forEach(card => {
    card.style.display = card.dataset.name.toLowerCase().includes(query) ? '' : 'none';
  });
});
document.getElementById('menuToggle').addEventListener('click', () => {
  document.querySelector('nav').classList.toggle('open');
});
