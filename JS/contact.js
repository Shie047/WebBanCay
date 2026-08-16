(() => {
    let discountRate = 0;
    let appliedCoupon = null;
    const validCoupons = {
        'ANHTHANH88': 0.1,
        'MINHKIEN99': 0.1,
        'NHATHAO77': 0.1,
        'START001': 0.1
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
    };

    const loadCheckoutData = () => {
        const checkoutItem = JSON.parse(localStorage.getItem('checkoutItem'));
        if (checkoutItem) return [checkoutItem];
        const cartItems = JSON.parse(localStorage.getItem('cart'));
        if (cartItems && cartItems.length > 0) return cartItems;
        return [];
    };

    let currentOrderItems = loadCheckoutData();

    const renderOrderItems = () => {
        const productList = document.querySelector('.product-list');
        const summaryContainer = document.querySelector('.order-summary');
        
        if (!productList || !summaryContainer) return;

        if (currentOrderItems.length === 0) {
            productList.innerHTML = '<div style="padding: 20px; text-align: center; color: rgba(45,44,44,0.7);">Không có sản phẩm nào để thanh toán.</div>';
            summaryContainer.innerHTML = '';
            return;
        }

        productList.innerHTML = '';
        let subtotal = 0;

        currentOrderItems.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            const itemHTML = `
                <div class="product-item">
                    <div class="product-thumb">
                        <img src="${item.image_url}" alt="${item.name}" />
                    </div>
                    <div class="product-info">
                        <div class="product-name-row">
                            <span class="product-name">${item.name}</span>
                            <button class="remove-btn" type="button" data-index="${index}">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                            </button>
                        </div>
                        <div class="product-price">${formatPrice(item.price)}</div>
                        <div class="product-bottom-row">
                            <div class="qty-label">
                                Số lượng:
                                <div class="qty-control">
                                    <button type="button" class="qty-btn-minus" data-index="${index}">-</button>
                                    <span>${item.quantity}</span>
                                    <button type="button" class="qty-btn-plus" data-index="${index}">+</button>
                                </div>
                            </div>
                            <div class="subtotal-block">
                                Thành tiền:<br />
                                <span class="subtotal-value">${formatPrice(itemTotal)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            productList.insertAdjacentHTML('beforeend', itemHTML);
        });

        const shippingFee = 30000;
        const discountAmount = subtotal * discountRate;
        const total = Math.max(0, subtotal + shippingFee - discountAmount);

        let discountRow = '';
        if (discountRate > 0) {
            discountRow = `
                <div class="summary-row" style="color: #2e6213; font-weight: 500;">
                    <span>Giảm giá (${discountRate * 100}%)</span><span>-${formatPrice(discountAmount)}</span>
                </div>
            `;
        }

        summaryContainer.innerHTML = `
            <div class="summary-row">
                <span>Tạm tính</span><span>${formatPrice(subtotal)}</span>
            </div>
            <div class="summary-row">
                <span>Phí vận chuyển</span><span>${formatPrice(shippingFee)}</span>
            </div>
            ${discountRow}
            <div class="summary-row total">
                <span>Tổng cộng</span><span>${formatPrice(total)}</span>
            </div>
        `;

        document.querySelectorAll('.qty-btn-plus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                currentOrderItems[idx].quantity += 1;
                updateStorageAndRender();
            });
        });

        document.querySelectorAll('.qty-btn-minus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                if (currentOrderItems[idx].quantity > 1) {
                    currentOrderItems[idx].quantity -= 1;
                    updateStorageAndRender();
                }
            });
        });

        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                currentOrderItems.splice(idx, 1);
                updateStorageAndRender();
            });
        });
    };

    const updateStorageAndRender = () => {
        if (localStorage.getItem('checkoutItem')) {
            if (currentOrderItems.length > 0) {
                localStorage.setItem('checkoutItem', JSON.stringify(currentOrderItems[0]));
            } else {
                localStorage.removeItem('checkoutItem');
            }
        } else {
            localStorage.setItem('cart', JSON.stringify(currentOrderItems));
        }
        renderOrderItems();
    };

    const setupCoupon = () => {
        const btnApply = document.getElementById('btn-apply-coupon');
        const inputCoupon = document.getElementById('coupon-code');
        const msgEl = document.getElementById('coupon-msg');
        const suggestionsBox = document.getElementById('coupon-suggestions');

        if (!btnApply || !inputCoupon || !suggestionsBox) return;

        const renderCouponSuggestions = () => {
            let savedCoupons = JSON.parse(localStorage.getItem('savedCoupons')) || [];
            if (savedCoupons.length === 0) {
                suggestionsBox.style.display = 'none';
                return;
            }
            suggestionsBox.innerHTML = savedCoupons.map(code => `<div class="coupon-suggestion-item">${code}</div>`).join('');
            suggestionsBox.style.display = 'block';

            document.querySelectorAll('.coupon-suggestion-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    inputCoupon.value = e.target.textContent;
                    suggestionsBox.style.display = 'none';
                });
            });
        };

        inputCoupon.addEventListener('focus', renderCouponSuggestions);
        
        inputCoupon.addEventListener('input', () => {
            let val = inputCoupon.value.trim().toUpperCase();
            let savedCoupons = JSON.parse(localStorage.getItem('savedCoupons')) || [];
            let filtered = savedCoupons.filter(c => c.includes(val));
            if (filtered.length === 0) {
                suggestionsBox.style.display = 'none';
                return;
            }
            suggestionsBox.innerHTML = filtered.map(code => `<div class="coupon-suggestion-item">${code}</div>`).join('');
            suggestionsBox.style.display = 'block';
            document.querySelectorAll('.coupon-suggestion-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    inputCoupon.value = e.target.textContent;
                    suggestionsBox.style.display = 'none';
                });
            });
        });

        document.addEventListener('click', (e) => {
            if (!inputCoupon.contains(e.target) && !suggestionsBox.contains(e.target)) {
                suggestionsBox.style.display = 'none';
            }
        });

        btnApply.addEventListener('click', () => {
            const code = inputCoupon.value.trim().toUpperCase();
            let savedCoupons = JSON.parse(localStorage.getItem('savedCoupons')) || [];
            let usedCoupons = JSON.parse(localStorage.getItem('usedCoupons')) || [];
            
            if (usedCoupons.includes(code)) {
                discountRate = 0;
                appliedCoupon = null;
                msgEl.textContent = 'Mã giảm giá này đã được sử dụng!';
                msgEl.className = 'coupon-msg error';
                renderOrderItems();
                return;
            }

            if (validCoupons[code] && savedCoupons.includes(code)) {
                discountRate = validCoupons[code];
                appliedCoupon = code;
                msgEl.textContent = `Áp dụng thành công mã ${code}! Giảm ${discountRate * 100}%.`;
                msgEl.className = 'coupon-msg success';
                renderOrderItems();
            } else {
                discountRate = 0;
                appliedCoupon = null;
                msgEl.textContent = 'Bạn chưa lấy mã này hoặc mã không hợp lệ!';
                msgEl.className = 'coupon-msg error';
                renderOrderItems();
            }
        });
    };

    const setupLocationPicker = () => {
        const btnLocation = document.getElementById('btn-get-location');
        const addressInput = document.getElementById('address');

        if (!btnLocation || !addressInput) return;

        btnLocation.addEventListener('click', () => {
            if (!navigator.geolocation) {
                alert('Trình duyệt của bạn không hỗ trợ định vị.');
                return;
            }

            btnLocation.textContent = 'Đang xác định vị trí...';

            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;

                    try {
                        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&addressdetails=1`);
                        const data = await response.json();
                        addressInput.value = data.display_name || `${lat}, ${lon}`;
                    } catch (error) {
                        addressInput.value = `Vị trí tọa độ: ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
                    }

                    btnLocation.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> Sử dụng vị trí hiện tại`;
                },
                (error) => {
                    alert('Không thể truy cập vị trí. Vui lòng cho phép quyền truy cập vị trí trong cài đặt trình duyệt.');
                    btnLocation.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> Sử dụng vị trí hiện tại`;
                }
            );
        });
    };

    const setupCheckoutForm = () => {
        const form = document.getElementById('checkout-form');
        if (!form) return;

        const loggedInEmail = localStorage.getItem('currentUser');
        if (loggedInEmail) {
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === loggedInEmail);
            if (user) {
                if (user.name) document.getElementById('fullname').value = user.name;
                if (user.phone) document.getElementById('phone').value = user.phone;
                document.getElementById('email').value = user.email;
            }
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (currentOrderItems.length === 0) {
                alert("Không có sản phẩm nào để đặt hàng!");
                return;
            }

            const fullname = document.getElementById('fullname').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const address = document.getElementById('address').value.trim();

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phoneRegex = /^(84|0)(3|5|7|8|9)[0-9]{8}$/;

            if (!fullname || !phone || !email || !address) {
                alert("Vui lòng điền đầy đủ thông tin bắt buộc!");
                return;
            }
            if (!emailRegex.test(email)) {
                alert("Email không hợp lệ!");
                return;
            }
            if (!phoneRegex.test(phone)) {
                alert("Số điện thoại không hợp lệ!");
                return;
            }

            alert("Xác nhận đặt hàng thành công! Đơn hàng sẽ được xử lý và gửi thông tin về email " + email);
            
            if (appliedCoupon) {
                let savedCoupons = JSON.parse(localStorage.getItem('savedCoupons')) || [];
                savedCoupons = savedCoupons.filter(c => c !== appliedCoupon);
                localStorage.setItem('savedCoupons', JSON.stringify(savedCoupons));

                let usedCoupons = JSON.parse(localStorage.getItem('usedCoupons')) || [];
                if (!usedCoupons.includes(appliedCoupon)) {
                    usedCoupons.push(appliedCoupon);
                }
                localStorage.setItem('usedCoupons', JSON.stringify(usedCoupons));
            }

            if (localStorage.getItem('checkoutItem')) {
                localStorage.removeItem('checkoutItem');
            } else {
                localStorage.removeItem('cart');
            }
            
            window.location.href = 'index.html';
        });
    };

    document.addEventListener('DOMContentLoaded', () => {
        renderOrderItems();
        setupCoupon();
        setupLocationPicker();
        setupCheckoutForm();
    });
})();