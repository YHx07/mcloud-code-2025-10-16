document.addEventListener('DOMContentLoaded', function() {
    const SHEET_ID = '1YOGG98qfkOKa60QYfDyP_3NduKPFkpftlgEeVJmuJ0E';
    const API_KEY = 'AIzaSyCjzBmVtdZ00o3M4wWqV6ahK5tH0Wh15iY';

    let menu = [];
    let currentLanguage = 'en';
    const menuContainer = document.getElementById('menu');
    const cartItems = document.getElementById('cartItems');
    const checkoutBtn = document.getElementById('checkoutBtn');
    let cart = [];

    function loadMenuFromGoogleSheet() {
        fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/Sheet1?key=${API_KEY}`)
            .then(response => response.json())
            .then(data => {
                console.log('Data from API:', data);
                if (!data.values) {
                    throw new Error('No data found in Google Sheets response.');
                }
                const rows = data.values;
                menu = rows.slice(1).map(row => ({
                    id: parseInt(row[0]),
                    name: { en: row[1], es: row[2] },
                    price: parseFloat(row[3]),
                    imageUrl: row[4]
                }));
                renderMenu();
            })

            .catch(error => console.error('Error loading data from Google Sheets:', error));
    }

    function renderMenu() {
        menuContainer.innerHTML = '';
        menu.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.classList.add('menu-item');
            menuItem.innerHTML = `
                <img src="${item.imageUrl}" alt="${item.name[currentLanguage]}">
                <h3>${item.name[currentLanguage]}</h3>
                <p>$${item.price.toFixed(2)}</p>
                <button onclick="addToCart(${item.id})">${currentLanguage === 'en' ? 'Add to Cart' : 'AÃ±adir al Carrito'}</button>
            `;
            menuContainer.appendChild(menuItem);
        });
    }

    window.addToCart = function(id) {
        const item = menu.find(menuItem => menuItem.id === id);
        cart.push(item);
        renderCart();
    };

    function renderCart() {
        cartItems.innerHTML = '';
        cart.forEach((item, index) => {
            const cartItem = document.createElement('li');
            cartItem.innerHTML = `
                ${item.name[currentLanguage]} - $${item.price.toFixed(2)}
                <button onclick="removeFromCart(${index})">${currentLanguage === 'en' ? 'Remove' : 'Eliminar'}</button>
            `;
            cartItems.appendChild(cartItem);
        });
        checkoutBtn.innerText = currentLanguage === 'en' ? 'Checkout' : 'Pagar';
    }

    window.removeFromCart = function(index) {
        cart.splice(index, 1);
        renderCart();
    };

    window.changeLanguage = function(language) {
        currentLanguage = language;
        document.getElementById('heading').innerText = language === 'en' ? 'Restaurant Menu' : 'MenÃº del Restaurante';
        document.getElementById('cartHeading').innerText = language === 'en' ? 'Cart' : 'Carrito';
        renderMenu();
        renderCart();
    };

    window.checkout = function() {
        alert('Checkout functionality is not implemented yet.');
    };

    loadMenuFromGoogleSheet();
});
