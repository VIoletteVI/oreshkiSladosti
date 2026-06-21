document.addEventListener('DOMContentLoaded', function() {
    // Загружаем корзину из localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Обновляем отображение корзины
    updateCartDisplay();

    // Функция обновления отображения корзины
    function updateCartDisplay() {
        const cartItems = document.getElementById('cart-items');
        const totalPrice = document.getElementById('total-price');

        // Очищаем содержимое корзины
        cartItems.innerHTML = '';

        // Если корзина пуста
        if (cart.length === 0) {
            cartItems.innerHTML = '<p>Корзина пуста</p>';
            totalPrice.textContent = '0';
            return;
        }

        // Отображаем товары в корзине
        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <div class="item-details">
                    <strong>${item.name}</strong><br>
            ${item.price} ₽ × ${item.quantity} = ${itemTotal} ₽
        </div>
        <div class="item-controls">
            <button class="quantity-btn decrease" data-id="${item.id}">−</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn increase" data-id="${item.id}">+</button>
            <button class="remove-btn" data-id="${item.id}">Удалить</button>
        </div>
            `;
            cartItems.appendChild(cartItemElement);
        });

        // Обновляем общую стоимость
        totalPrice.textContent = total;

        // Добавляем обработчики событий для кнопок управления
        document.querySelectorAll('.quantity-btn.increase').forEach(btn => {
            btn.addEventListener('click', increaseQuantity);
        });

        document.querySelectorAll('.quantity-btn.decrease').forEach(btn => {
            btn.addEventListener('click', decreaseQuantity);
        });

        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', removeItem);
        });
    }

    // Увеличение количества товара
    function increaseQuantity(e) {
        const productId = e.target.getAttribute('data-id');
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity += 1;
            saveCart();
            updateCartDisplay();
        }
    }

    // Уменьшение количества товара
    function decreaseQuantity(e) {
        const productId = e.target.getAttribute('data-id');
        const item = cart.find(item => item.id === productId);
        if (item && item.quantity > 1) {
            item.quantity -= 1;
            saveCart();
            updateCartDisplay();
        } else if (item && item.quantity === 1) {
            // Если количество равно 1, удаляем товар
            removeItem(e);
        }
    }

    // Удаление товара из корзины
    function removeItem(e) {
        const productId = e.target.getAttribute('data-id');
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        updateCartDisplay();
    }

    // Сохранение корзины в localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Обработчик кнопки оформления заказа
    document.getElementById('checkout-btn').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Корзина пуста! Добавьте товары перед оформлением заказа.');
            return;
        }
        alert('Заказ оформлен! Спасибо за покупку!');
        // Здесь можно добавить отправку данных на сервер
        cart = [];
        saveCart();
        updateCartDisplay();
    });
});
