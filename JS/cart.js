(() => {
    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
    };

    window.renderCartItems = () => {
        const container = document.getElementById('cart-items-container');
        if (!container) return;

        const currentUser = localStorage.getItem('currentUser');
        if (!currentUser) {
            container.innerHTML = '<p style="padding: 40px; text-align: center; font-size: 18px; color: rgba(45, 44, 44, 0.8);">Vui lòng đăng nhập để xem giỏ hàng của bạn.</p>';
            return;
        }

        const cart = window.getCart ? window.getCart() : [];
        container.innerHTML = '';

        if (cart.length === 0) {
            container.innerHTML = '<p style="padding: 40px; text-align: center; font-size: 18px; color: rgba(45, 44, 44, 0.8);">Giỏ hàng của bạn đang trống.</p>';
            return;
        }

        cart.forEach((item, index) => {
            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <div class="col-product">
                    <a href="detail.html?id=${item.id}" class="product-info-link">
                        <img src="${item.image_url}" alt="${item.name}">
                        <div class="product-info">
                            <h4>${item.name}</h4>
                            <p>Mã SP: ${item.id}</p>
                        </div>
                    </a>
                </div>
                <div class="col-price">${formatPrice(item.price)}</div>
                <div class="col-qty">
                    <div class="qty-control">
                        <button class="qty-btn btn-minus" data-index="${index}">-</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn btn-plus" data-index="${index}">+</button>
                    </div>
                </div>
                <div class="col-buy">
                    <button class="btn-buy-now-item" data-index="${index}">Mua ngay</button>
                </div>
                <div class="col-action">
                    <button class="btn-delete" data-index="${index}">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                </div>
            `;
            container.appendChild(row);
        });

        document.querySelectorAll('.btn-plus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                updateQuantity(idx, 1);
            });
        });

        document.querySelectorAll('.btn-minus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                updateQuantity(idx, -1);
            });
        });

        document.querySelectorAll('.btn-buy-now-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                const cartData = window.getCart();
                localStorage.setItem('checkoutItem', JSON.stringify(cartData[idx]));
                window.location.href = 'contact.html';
            });
        });

        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                removeItem(idx);
            });
        });
    };

    const updateQuantity = (index, change) => {
        let cart = window.getCart();
        if (cart[index]) {
            const item = cart[index];
            let newQty = item.quantity + change;
            if (newQty < 1) newQty = 1;
            if (typeof item.stock === 'number' && newQty > item.stock) {
                alert(`Chỉ còn ${item.stock} sản phẩm trong kho.`);
                newQty = item.stock;
            }
            item.quantity = newQty;
            window.saveCart(cart);
            window.renderCartItems();
        }
    };

    const removeItem = (index) => {
        let cart = window.getCart();
        cart.splice(index, 1);
        window.saveCart(cart);
        window.renderCartItems();
    };

    document.addEventListener('DOMContentLoaded', () => {
        if (typeof window.renderHeader === 'function') window.renderHeader();
        if (typeof window.renderFooter === 'function') window.renderFooter();
        if (typeof window.renderAuthModals === 'function') window.renderAuthModals();
        if (typeof window.setupAuthLogic === 'function') window.setupAuthLogic();
        window.renderCartItems();
    });
})();