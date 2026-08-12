const products = [
    {
        id: 1,
        name: "Ноутбук Lenovo",
        description: "Отличный ноутбук для учебы и работы.",
        price: 850000
    },
    {
        id: 2,
        name: "Наушники Air Pods",
        description: "Беспроводные наушники с качественным звуком.",
        price: 180000
    },
    {
        id: 3,
        name: "Игровая мышь",
        description: "Эргономичная мышь с RGB-подсветкой.",
        price: 65000
    },
    {
        id: 4,
        name: "Наушники Sony WH-1000XM4",
        description: "Беспроводные наушники с качественным звуком.",
        price: 320000
    },
    {
        id: 5,
        name: "IPad Pro",
        description: "Планшет с отличной производительностью.",
        price: 520000
    },
    {
        id: 6,
        name: "MacBook Air",
        description: "Легкий и мощный ноутбук от Apple.",
        price: 980000
    },
    {
        id: 7,
        name: "MacBook Air M4",
        description: "Легкий и мощный ноутбук от Apple.",
        price: 1000000
    },
    {
        id: 8,
        name: "MacBook Air M5",
        description: "Легкий и мощный ноутбук от Apple.",
        price: 980000
    }
];

const cart = [];

function formatCurrency(value) {
    return `${value.toLocaleString("ru-RU")} ₸`;
}

function renderProducts(productsList, productsToRender = products) {
    if (!productsList) {
        return;
    }

    productsList.innerHTML = productsToRender.map(product => `
        <div class="cards__item">
            <h3 class="cards__subtitle">${product.name}</h3>
            <p class="cards__text">${product.description}</p>
            <p class="cards__price">${formatCurrency(product.price)}</p>
            <button class="buy-button" data-id="${product.id}">
                Добавить в корзину
            </button>
        </div>
    `).join("");
}

function renderCart(cartItems, cartCount, cartTotal) {
    if (!cartItems || !cartCount || !cartTotal) {
        return;
    }

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="cart__empty">Корзина пока пуста</p>';
        cartCount.textContent = "0";
        cartTotal.textContent = "0 ₸";
        return;
    }

    cartItems.innerHTML = "";
    let total = 0;
    let totalCount = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        totalCount += item.quantity;

        cartItems.innerHTML += `
            <div class="cart__item">
                <div>
                    <p class="cart__item-name">${item.name}</p>
                    <p class="cart__item-price">${formatCurrency(item.price)} за шт.</p>
                </div>
                <div class="cart__controls">
                    <button class="cart__control" data-action="decrease" data-id="${item.id}">−</button>
                    <span class="cart__quantity">${item.quantity}</span>
                    <button class="cart__control" data-action="increase" data-id="${item.id}">+</button>
                </div>
            </div>
        `;
    });

    cartCount.textContent = totalCount;
    cartTotal.textContent = formatCurrency(total);
}

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) {
        return;
    }

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    renderCart(document.querySelector("#cart-items"), document.querySelector("#cart-count"), document.querySelector("#cart-total"));
}

function changeCartQuantity(productId, action) {
    const item = cart.find(entry => entry.id === productId);

    if (!item) {
        return;
    }

    if (action === "increase") {
        item.quantity += 1;
    } else if (action === "decrease") {
        item.quantity -= 1;

        if (item.quantity <= 0) {
            const index = cart.findIndex(entry => entry.id === productId);
            cart.splice(index, 1);
        }
    }

    renderCart(document.querySelector("#cart-items"), document.querySelector("#cart-count"), document.querySelector("#cart-total"));
}

function init() {
    const productsList = document.querySelector("#products-list");
    const cartItems = document.querySelector("#cart-items");
    const cartCount = document.querySelector("#cart-count");
    const cartTotal = document.querySelector("#cart-total");
    const moreButton = document.querySelector("#moreButton");
    const cheapProductsButton = document.querySelector("#cheapProductsButton");
    const contactForm = document.querySelector("#contact-form-element");
    const formStatus = document.querySelector("#form-status");

    renderProducts(productsList);
    renderCart(cartItems, cartCount, cartTotal);

    if (cheapProductsButton) {
        cheapProductsButton.addEventListener("click", function () {
            const дешёвые = products
                .filter(т =>
                    т.price < 500000
                );

            renderProducts(productsList, дешёвые);
        });
    }

    if (moreButton) {
        moreButton.addEventListener("click", function () {
            alert("Спасибо за интерес к нашим товарам!");
        });
    }

    const themeButton = document.querySelector("#themeButton");
    if (themeButton) {
        themeButton.addEventListener("click", function () {
            document.body.classList.toggle("dark");
        });
    }

    if (productsList) {
        productsList.addEventListener("click", function (event) {
            const button = event.target.closest(".buy-button");

            if (button) {
                addToCart(Number(button.dataset.id));
            }
        });
    }

    if (cartItems) {
        cartItems.addEventListener("click", function (event) {
            const button = event.target.closest(".cart__control");

            if (button) {
                changeCartQuantity(Number(button.dataset.id), button.dataset.action);
            }
        });
    }

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            
            const name = contactForm.querySelector("#name").value.trim();
            const email = contactForm.querySelector("#email").value.trim();
            const message = contactForm.querySelector("#message").value.trim();
            const phone = contactForm.querySelector("#phone").value.trim();

            const namePattern = /^[A-Za-zА-Яа-яЁё\s]+$/;
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phonePattern = /^\+?\d{10,15}$/;

            if (!namePattern.test(name)) {
                formStatus.textContent = "Пожалуйста, введите корректное имя.";
                return;
            }

            if (!emailPattern.test(email)) {
                formStatus.textContent = "Пожалуйста, введите корректный email.";
                return;
            }
            
            if (!phonePattern.test(phone)) {
                formStatus.textContent = "Пожалуйста, введите корректный номер телефона.";
                return;
            }

            if (message.length < 5) {
                formStatus.textContent = "Пожалуйста, введите сообщение.";
                return;
            }

            alert("Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.");
            contactForm.reset();
            formStatus.textContent = "";
        });
    }
}

document.addEventListener("DOMContentLoaded", init);    
            

