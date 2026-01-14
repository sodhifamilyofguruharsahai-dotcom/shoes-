document.addEventListener('DOMContentLoaded', () => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartCount();

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const name = btn.dataset.name;
            const price = parseFloat(btn.dataset.price);
            cart.push({ id, name, price });
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            alert('Added to cart!');
        });
    });

    if (document.getElementById('cart-items')) {
        displayCart();
    }

    function updateCartCount() {
        const count = cart.length;
        document.getElementById('cart-count').textContent = count;
    }

    function displayCart() {
        const cartItems = document.getElementById('cart-items');
        const total = document.getElementById('cart-total');
        cartItems.innerHTML = '';
        let sum = 0;
        cart.forEach(item => {
            cartItems.innerHTML += `<p>${item.name} - $${item.price}</p>`;
            sum += item.price;
        });
        total.textContent = sum.toFixed(2);
    }
});