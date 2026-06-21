document.addEventListener('DOMContentLoaded', function() {
    // Инициализация корзины: загружаем из localStorage или создаём пустой массив
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Обновляем отображение количества для всех товаров при загрузке страницы
    updateAllQuantities();

    // Обработчики для кнопок плюс/минус
    document.querySelectorAll('.qty-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.closest('.quantity-controls').getAttribute('data-id');
            const isPlus = this.classList.contains('plus');

            // Находим товар в корзине
            const cartItem = cart.find(item => item.id === productId);

            if (isPlus) {
                // Если товара нет в корзине, добавляем с количеством 1
                if (!cartItem) {
                    const productCard = this.closest('.product-card');
                    cart.push({
                id: productId,
                name: productCard.querySelector('h3').textContent,
                price: parseInt(productCard.querySelector('.price').textContent.replace(' ₽', '').replace(/\s/g, '')),
                quantity: 1
            });
        } else {
            // Иначе увеличиваем количество
            cartItem.quantity += 1;
        }
    } else {
        // Кнопка минус: уменьшаем количество или удаляем товар
        if (cartItem && cartItem.quantity > 1) {
            cartItem.quantity -= 1;
        } else if (cartItem) {
            // Удаляем товар, если количество 1 (после уменьшения станет 0)
            cart = cart.filter(item => item.id !== productId);
        }
        // Если товара нет, ничего не делаем (количество уже 0)
    }

    // Сохраняем обновлённую корзину в localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Обновляем отображение количества на всех карточках товаров
    updateAllQuantities();
    // Показываем уведомление о действии
    showNotification(isPlus ? 'Товар добавлен в корзину!' : 'Количество уменьшено');
});
});

// Функция обновления отображения количества для всех товаров
function updateAllQuantities() {
    document.querySelectorAll('.quantity-controls').forEach(control => {
        const productId = control.getAttribute('data-id');
        const qtyDisplay = control.querySelector('.qty-display');
        const cartItem = cart.find(item => item.id === productId);
        
        if (cartItem) {
            qtyDisplay.textContent = cartItem.quantity;
        } else {
            qtyDisplay.textContent = '0';
        }
    });
}

// Показ уведомления пользователю
function showNotification(message) {
    // Удаляем старое уведомление, если оно уже есть на странице
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Создаём новый элемент уведомления
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #2ecc71;
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        transition: opacity 0.5s;
    `;
    document.body.appendChild(notification);

    // Автоматически скрываем уведомление через 3 секунды
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}
});
