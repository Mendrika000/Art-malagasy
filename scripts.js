const categories = ["Sculptures", "Vanneries", "Textiles", "Peintures", "Instruments"];
const categoryContainer = document.getElementById('categories');
const gallery = document.getElementById('gallery');
const title = document.getElementById('categoryTitle');

let selectedCategory = "Sculptures";

function renderCategories() {
  categoryContainer.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `btn btn-custom ${cat === selectedCategory ? 'active' : ''}`;
    btn.innerText = cat;
    btn.onclick = () => {
      selectedCategory = cat;
      title.innerText = cat;
      renderCategories();
      renderGallery();
    };
    categoryContainer.appendChild(btn);
  });
}

function renderGallery() {
  gallery.innerHTML = '';
  const folder = selectedCategory.toLowerCase();
  const imageCount = 3;

  for (let i = 1; i <= imageCount; i++) {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-4';
    col.innerHTML = `
      <div class="card shadow h-100">
        <img src="${folder}/image${i}.jpg" class="card-img-top" alt="${selectedCategory} ${i}">
        <div class="card-body">
          <h5 class="card-title">Œuvre ${i}</h5>
          <p class="card-text">
            Création artisanale issue de la tradition ${selectedCategory.toLowerCase()} malgache.
          </p>
        </div>
      </div>
    `;
    gallery.appendChild(col);
  }
}

// Simple login logic
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === 'admin' && pass === 'admin') {
      loginMessage.style.color = 'green';
      loginMessage.innerText = 'Connexion réussie !';
      setTimeout(() => location.reload(), 1000);
    } else {
      loginMessage.innerText = 'Nom d’utilisateur ou mot de passe incorrect.';
    }
  });
}

renderCategories();
renderGallery();
