(() => {
    let currentProduct = null;
    
    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
    };

    const fetchProductDetail = async () => {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        const container = document.getElementById('product-detail-container');
        
        if (!productId) {
            container.innerHTML = '<h2>Không tìm thấy mã sản phẩm.</h2>';
            return;
        }

        try {
            const response = await fetch('../Json/DataPlant.json');
            if (!response.ok) throw new Error('Error');
            const data = await response.json();
            
            currentProduct = data.find(p => p.id === productId);

            if (currentProduct) {
                document.getElementById('breadcrumb-name').textContent = currentProduct.name;
                renderProductHTML();
            } else {
                container.innerHTML = '<h2>Sản phẩm không tồn tại.</h2>';
            }
        } catch (error) {
            container.innerHTML = '<h2>Lỗi tải dữ liệu sản phẩm.</h2>';
        }
    };

    const renderProductHTML = () => {
        const container = document.getElementById('product-detail-container');
        container.innerHTML = `
            <div class="detail-image-box">
                <img src="${currentProduct.image_url}" alt="${currentProduct.name}">
            </div>
            <div class="detail-info-box">
                <h1 class="detail-title">${currentProduct.name}</h1>
                <div class="detail-price">${formatPrice(currentProduct.price)}</div>
                
                <div class="detail-specs">
                    <div class="spec-row"><strong>Mã sản phẩm:</strong> ${currentProduct.id}</div>
                    <div class="spec-row"><strong>Tên khoa học:</strong> ${currentProduct.scientific_name}</div>
                    <div class="spec-row"><strong>Danh mục:</strong> ${currentProduct.category}</div>
                    <div class="spec-row"><strong>Tình trạng:</strong> Còn ${currentProduct.stock} sản phẩm</div>
                </div>

                <p class="detail-desc">${currentProduct.description}</p>

                <div class="qty-selection">
                    <span style="font-weight: 600; font-size: 18px;">Số lượng:</span>
                    <div class="qty-control">
                        <button class="qty-btn" id="btn-decrease">-</button>
                        <span class="qty-value" id="qty-display">1</span>
                        <button class="qty-btn" id="btn-increase">+</button>
                    </div>
                </div>

                <div class="action-buttons">
                    <button class="btn-add-cart" id="btn-add-to-cart">Thêm vào giỏ hàng</button>
                    <button class="btn-buy-now" id="btn-buy-now">Mua ngay</button>
                </div>
            </div>
        `;

        setupProductActions();
    };

    const setupProductActions = () => {
        let currentQty = 1;
        const qtyDisplay = document.getElementById('qty-display');

        document.getElementById('btn-decrease').addEventListener('click', () => {
            if (currentQty > 1) {
                currentQty--;
                qtyDisplay.textContent = currentQty;
            }
        });

        document.getElementById('btn-increase').addEventListener('click', () => {
            if (currentQty < currentProduct.stock) {
                currentQty++;
                qtyDisplay.textContent = currentQty;
            }
        });

        document.getElementById('btn-add-to-cart').addEventListener('click', () => {
            const currentUser = localStorage.getItem('currentUser');
            if (!currentUser) {
                alert('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!');
                const modal = document.getElementById('auth-modal');
                if (modal) modal.style.display = 'flex';
                return;
            }

            let cart = window.getCart ? window.getCart() : [];
            let existingItem = cart.find(item => item.id === currentProduct.id);

            if (existingItem) {
                const newQty = existingItem.quantity + currentQty;
                if (newQty > currentProduct.stock) {
                    alert(`Chỉ còn ${currentProduct.stock} sản phẩm trong kho. Giỏ hàng của bạn đã có ${existingItem.quantity} sản phẩm này.`);
                    existingItem.quantity = currentProduct.stock;
                } else {
                    existingItem.quantity = newQty;
                }
                existingItem.stock = currentProduct.stock;
            } else {
                cart.push({
                    id: currentProduct.id,
                    name: currentProduct.name,
                    price: currentProduct.price,
                    quantity: currentQty,
                    stock: currentProduct.stock,
                    image_url: currentProduct.image_url
                });
            }

            if(window.saveCart) {
                window.saveCart(cart);
            }
            alert('Đã thêm sản phẩm vào giỏ hàng thành công!');
        });

        document.getElementById('btn-buy-now').addEventListener('click', () => {
            const currentUser = localStorage.getItem('currentUser');
            if (!currentUser) {
                alert('Vui lòng đăng nhập để mua hàng!');
                const modal = document.getElementById('auth-modal');
                if (modal) modal.style.display = 'flex';
                return;
            }

            const checkoutItem = {
                id: currentProduct.id,
                name: currentProduct.name,
                price: currentProduct.price,
                quantity: currentQty,
                image_url: currentProduct.image_url
            };
            localStorage.setItem('checkoutItem', JSON.stringify(checkoutItem));
            window.location.href = 'contact.html';
        });
    };

    document.addEventListener('DOMContentLoaded', () => {
        if (typeof renderHeader === 'function') renderHeader();
        if (typeof renderFooter === 'function') renderFooter();
        if (typeof renderAuthModals === 'function') renderAuthModals();
        if (typeof setupAuthLogic === 'function') setupAuthLogic();
        fetchProductDetail();
    });
})();