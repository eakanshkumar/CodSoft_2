// Toggle mobile menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

function showToast() {
    let toast = document.getElementById("toast");
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 4000);
}

document.getElementById("newsletter-suscription").addEventListener("submit", function (e) {
    e.preventDefault();
    showToast();
});


hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Filter products by category
const filterButtons = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product-card');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        products.forEach(product => {
            if (filter === 'all') {
                product.style.display = '';
            } else {
                if (product.classList.contains(filter)) {
                    product.style.display = '';
                } else {
                    product.style.display = 'none';
                }
            }
        });
    });
});

// Carousel scroll
const grid = document.querySelector('.product-grid');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
nextBtn.addEventListener('click', () => {
    const cardWidth = grid.querySelector('.product-card').clientWidth + 20;
    grid.scrollBy({ left: cardWidth, behavior: 'smooth' });
});
prevBtn.addEventListener('click', () => {
    const cardWidth = grid.querySelector('.product-card').clientWidth + 20;
    grid.scrollBy({ left: -cardWidth, behavior: 'smooth' });
});

// Cart functionality
const cartIcon = document.querySelector('.cart-icon');
const miniCart = document.querySelector('.mini-cart');
const cartCountEl = document.querySelector('.cart-count');
let cartCount = 0;
let cartItems = {};

// Toggle mini cart visibility on icon click
cartIcon.addEventListener('click', () => {
    miniCart.classList.toggle('visible');
});

// Add to Cart button functionality
const addCartButtons = document.querySelectorAll('.add-cart');
addCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productCard = button.closest('.product-card');
        const name = productCard.querySelector('h3').innerText;
        const price = productCard.querySelector('p').innerText;
        if (cartItems[name]) {
            cartItems[name].qty += 1;
        } else {
            cartItems[name] = { price: price, qty: 1 };
        }
        cartCount += 1;
        cartCountEl.innerText = cartCount;
        updateMiniCart();
    });
});

// Update mini cart content
function updateMiniCart() {
    if (cartCount === 0) {
        miniCart.innerHTML = '<p>Your cart is empty</p>';
    } else {
        let content = '';
        for (let item in cartItems) {
            content += '<div class="mini-cart-item"><span>'
                + cartItems[item].qty + ' x ' + item + '</span> '
                + '<span>' + cartItems[item].price + '</span></div>';
        }
        miniCart.innerHTML = content;
    }
}
