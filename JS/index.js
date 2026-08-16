(() => {
    let globalPlantData = [];

    const getCartKey = () => {
        const currentUser = localStorage.getItem('currentUser');
        return currentUser ? 'cart_' + currentUser : null;
    };

    const getCart = () => {
        const key = getCartKey();
        return key ? (JSON.parse(localStorage.getItem(key)) || []) : [];
    };

    const saveCart = (cart) => {
        const key = getCartKey();
        if (key) {
            localStorage.setItem(key, JSON.stringify(cart));
        }
    };

    window.getCartKey = getCartKey;
    window.getCart = getCart;
    window.saveCart = saveCart;

    const renderHeader = () => {
        const headerContainer = document.getElementById('header-container');
        if (headerContainer) {
            headerContainer.innerHTML = `
                <header class="header-top">
                    <div class="logo-area">
                        <img src="./Img/logo.png" alt="Logo" class="logo-img">
                        <div class="logo-text">Nhóm 3_BCN<br><span>Cây xanh cho cuộc sống</span></div>
                    </div>
                    <div class="search-bar-container" style="position: relative;">
                        <div class="search-bar">
                            <input type="text" id="search-input" placeholder="Tìm kiếm sản phẩm...">
                            <button class="search-btn" id="search-btn">Tìm kiếm</button>
                        </div>
                        <div class="search-suggestions" id="search-suggestions"></div>
                    </div>
                    <div class="header-actions">
                        <div class="user-action-wrapper" style="position: relative;">
                            <a href="#" class="login" id="btn-open-login">Đăng nhập</a>
                            <div class="user-dropdown" id="user-dropdown">
                                <a href="#" id="btn-logout" style="color: #D32F2F;">Đăng xuất</a>
                            </div>
                        </div>
                        <span class="divider">|</span>
                        <a href="cart.html" class="cart">
                            Giỏ hàng
                            <img src="./Img/shop.png" alt="Cart" class="cart-icon">
                        </a>
                    </div>
                    <div class="menu-toggle" id="mobile-menu">Menu</div>
                </header>
                <nav class="main-nav" id="nav-links">
                    <button class="btn-category">Danh mục sản phẩm</button>
                    <ul class="nav-links">
                        <li><a href="index.html" class="active">Trang chủ</a></li>
                        <li><a href="products.html">Sản phẩm</a></li>
                        <li><a href="contact.html">Đặt hàng</a></li>
                    </ul>
                </nav>
            `;
        }
    };

    const renderFooter = () => {
        const footerContainer = document.getElementById('footer-container');
        if (footerContainer) {
            footerContainer.innerHTML = `
                <footer class="site-footer">
                    <div class="footer-col">
                        <h3>Về Nhóm 3_BCN</h3>
                        <p>Sứ mệnh của chúng tôi là mang không gian xanh và năng lượng tích cực vào ngôi nhà của bạn.</p>
                        <p>12 Nguyễn Văn Bảo, Phường 4, Gò Vấp, TP.HCM</p>
                        <p>0705.120.807</p>
                        <p>lykien574@gmail.com</p>
                    </div>
                    <div class="footer-col">
                        <h3>Hỗ Trợ Khách Hàng</h3>
                        <ul>
                            <li><a href="shipping-policy.html">Chính sách giao hàng</a></li>
                            <li><a href="return-policy.html">Chính sách đổi trả</a></li>
                            <li><a href="plant-care.html">Hướng dẫn chăm sóc cây</a></li>
                            <li><a href="privacy-policy.html">Bảo mật thông tin</a></li>
                            <li><a href="terms-of-use.html">Điều khoản sử dụng</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h3>Liên Kết Nhanh</h3>
                        <ul>
                            <li><a href="index.html">Trang chủ</a></li>
                            <li><a href="products.html">Danh sách sản phẩm</a></li>
                            <li><a href="cart.html">Giỏ hàng của bạn</a></li>
                            <li><a href="profile.html">Hồ sơ cá nhân</a></li>
                        </ul>
                    </div>
                </footer>
            `;
        }
    };

    const renderAuthModals = () => {
        const modalHTML = `
            <div class="modal-overlay" id="auth-modal">
                <div class="auth-box" id="login-box">
                    <span class="close-modal close-auth">&times;</span>
                    <h2 class="auth-title">Đăng nhập</h2>
                    <p class="auth-subtitle">Chào mừng bạn trở lại!<br>Đăng nhập để tiếp tục mua sắm</p>
                    <form id="login-form">
                        <div class="input-group">
                            <label>Email</label>
                            <div class="input-wrapper">
                                <input type="text" id="login-email" placeholder="Nhập email của bạn">
                            </div>
                            <span class="error-msg" id="login-email-error"></span>
                        </div>
                        <div class="input-group">
                            <label>Mật khẩu</label>
                            <div class="input-wrapper">
                                <input type="password" id="login-password" placeholder="Nhập mật khẩu của bạn">
                            </div>
                            <span class="error-msg" id="login-password-error"></span>
                        </div>
                        <div class="auth-actions">
                            <label class="remember-me">
                                <input type="checkbox"> Ghi nhớ đăng nhập
                            </label>
                            <a href="#" class="forgot-pass">Quên mật khẩu?</a>
                        </div>
                        <button type="submit" class="btn-auth">Đăng nhập</button>
                    </form>
                    <p class="switch-hint">chưa có tài khoản? <span class="switch-link" id="go-to-register">Đăng ký ngay</span></p>
                </div>

                <div class="auth-box" id="register-box" style="display: none;">
                    <span class="close-modal close-auth">&times;</span>
                    <h2 class="auth-title">Đăng ký</h2>
                    <p class="auth-subtitle">Tạo tài khoản mới để trải nghiệm<br>mua sắm tại GreenLife</p>
                    <form id="register-form">
                        <div class="input-group">
                            <label>Họ và tên</label>
                            <div class="input-wrapper">
                                <input type="text" id="register-name" placeholder="Nhập họ và tên">
                            </div>
                            <span class="error-msg" id="register-name-error"></span>
                        </div>
                        <div class="input-group">
                            <label>Email</label>
                            <div class="input-wrapper">
                                <input type="text" id="register-email" placeholder="Nhập email của bạn">
                            </div>
                            <span class="error-msg" id="register-email-error"></span>
                        </div>
                        <div class="input-group">
                            <label>Số điện thoại</label>
                            <div class="input-wrapper">
                                <input type="text" id="register-phone" placeholder="Nhập số điện thoại">
                            </div>
                            <span class="error-msg" id="register-phone-error"></span>
                        </div>
                        <div class="input-group">
                            <label>Mật khẩu</label>
                            <div class="input-wrapper">
                                <input type="password" id="register-password" placeholder="Nhập mật khẩu của bạn">
                            </div>
                            <span class="error-msg" id="register-password-error"></span>
                        </div>
                        <div class="input-group">
                            <label>Xác nhận mật khẩu</label>
                            <div class="input-wrapper">
                                <input type="password" id="register-confirm" placeholder="Nhập lại mật khẩu của bạn">
                            </div>
                            <span class="error-msg" id="register-confirm-error"></span>
                        </div>
                        <div class="terms-group">
                            <input type="checkbox" id="register-terms">
                            <label for="register-terms">Tôi đồng ý với <span class="text-green"><a href="terms-of-service.html" target="_blank">điều khoản sử dụng</a></span> và <span class="text-green"><a href="privacy-policy.html" target="_blank">chính sách bảo mật</a></span> của GreenLife</label>
                        </div>
                        <span class="error-msg" id="register-terms-error"></span>
                        <button type="submit" class="btn-auth">Đăng ký</button>
                    </form>
                    <p class="switch-hint">Có tài khoản? <span class="switch-link" id="go-to-login">Đăng nhập ngay</span></p>
                </div>

                <div class="auth-box" id="logout-box" style="display: none;">
                    <span class="close-modal close-auth">&times;</span>
                    <h2 class="auth-title">Tài khoản</h2>
                    <p class="auth-subtitle">Quản lý thông tin tài khoản của bạn</p>
                    <div class="user-info-display">
                        <p><strong>Họ và tên:</strong> <span id="display-user-name"></span></p>
                        <p><strong>Email:</strong> <span id="display-user-email"></span></p>
                    </div>
                    <button id="btn-confirm-logout" class="btn-auth" style="background: #D32F2F; margin-top: 32px;">Đăng xuất tài khoản</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    };

    const setupAuthLogic = () => {
        const modal = document.getElementById('auth-modal');
        const btnOpen = document.getElementById('btn-open-login');
        const closeBtns = document.querySelectorAll('.close-auth');
        
        const loginBox = document.getElementById('login-box');
        const registerBox = document.getElementById('register-box');
        const logoutBox = document.getElementById('logout-box');
        const goToRegister = document.getElementById('go-to-register');
        const goToLogin = document.getElementById('go-to-login');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const btnConfirmLogout = document.getElementById('btn-confirm-logout');
        const userDropdown = document.getElementById('user-dropdown');

        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify([{ email: "test@gmail.com", password: "password123", name: "User Test", phone: "0901234567" }]));
        }

        const checkLoginState = () => {
            const loggedInEmail = localStorage.getItem('currentUser');
            if (loggedInEmail) {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(u => u.email === loggedInEmail);
                if (user) {
                    btnOpen.textContent = "Xin chào, " + user.name.split(' ').pop();
                    btnOpen.classList.add('logged-in');
                }
            } else {
                btnOpen.textContent = "Đăng nhập";
                btnOpen.classList.remove('logged-in');
            }
        };
        checkLoginState();

        if (btnOpen) btnOpen.addEventListener('click', (e) => { 
            e.preventDefault(); 
            if (btnOpen.classList.contains('logged-in')) {
                userDropdown.style.display = userDropdown.style.display === 'flex' ? 'none' : 'flex';
            } else {
                modal.style.display = 'flex'; 
                loginBox.style.display = 'flex'; 
                registerBox.style.display = 'none'; 
                logoutBox.style.display = 'none';
            }
        });

        closeBtns.forEach(btn => btn.addEventListener('click', () => modal.style.display = 'none'));
        window.addEventListener('click', (e) => { 
            if (e.target === modal) modal.style.display = 'none'; 
            if (!e.target.closest('.user-action-wrapper') && userDropdown) userDropdown.style.display = 'none';
        });
        
        goToRegister.addEventListener('click', () => { loginBox.style.display = 'none'; registerBox.style.display = 'flex'; });
        goToLogin.addEventListener('click', () => { registerBox.style.display = 'none'; loginBox.style.display = 'flex'; });

        const showError = (id, message) => { const err = document.getElementById(id); err.textContent = message; err.style.display = 'block'; };
        const hideError = (id) => { document.getElementById(id).style.display = 'none'; };

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(84|0)(3|5|7|8|9)[0-9]{8}$/;

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value.trim();
            let isValid = true;
            hideError('login-email-error'); hideError('login-password-error');

            if (!email) { showError('login-email-error', "Vui lòng nhập email"); isValid = false; }
            if (!password) { showError('login-password-error', "Vui lòng nhập mật khẩu"); isValid = false; }

            if (isValid) {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(u => u.email === email && u.password === password);

                if (user) {
                    alert("Đăng nhập thành công!");
                    localStorage.setItem('currentUser', email);
                    modal.style.display = 'none';
                    checkLoginState();
                    if (typeof window.renderCartItems === 'function') window.renderCartItems();
                } else {
                    showError('login-password-error', "Email hoặc mật khẩu không chính xác!");
                }
            }
        });

        if(btnConfirmLogout) {
            btnConfirmLogout.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('currentUser');
                checkLoginState();
                modal.style.display = 'none';
                alert("Bạn đã đăng xuất!");
                if (typeof window.renderCartItems === 'function') window.renderCartItems();
            });
        }
        
        const btnLogoutAction = document.getElementById('btn-logout');
        if(btnLogoutAction) {
            btnLogoutAction.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('currentUser');
                checkLoginState();
                userDropdown.style.display = 'none';
                alert("Bạn đã đăng xuất!");
                if (typeof window.renderCartItems === 'function') window.renderCartItems();
            });
        }

        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('register-name').value.trim();
            const email = document.getElementById('register-email').value.trim();
            const phone = document.getElementById('register-phone').value.trim();
            const password = document.getElementById('register-password').value.trim();
            const confirm = document.getElementById('register-confirm').value.trim();
            const terms = document.getElementById('register-terms').checked;
            let isValid = true;

            ['register-name-error', 'register-email-error', 'register-phone-error', 'register-password-error', 'register-confirm-error', 'register-terms-error'].forEach(hideError);

            if (!name) { showError('register-name-error', "Vui lòng nhập họ và tên"); isValid = false; }
            if (!email || !emailRegex.test(email)) { showError('register-email-error', "Email không hợp lệ"); isValid = false; }
            if (!phone || !phoneRegex.test(phone)) { showError('register-phone-error', "Số điện thoại không hợp lệ"); isValid = false; }
            if (!password || password.length < 6) { showError('register-password-error', "Mật khẩu phải từ 6 ký tự"); isValid = false; }
            if (password !== confirm) { showError('register-confirm-error', "Mật khẩu không khớp"); isValid = false; }
            if (!terms) { showError('register-terms-error', "Bạn phải đồng ý với điều khoản"); isValid = false; }

            if (isValid) {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                if (users.some(u => u.email === email)) {
                    showError('register-email-error', "Email này đã được đăng ký!");
                } else {
                    users.push({ name, email, phone, password });
                    localStorage.setItem('users', JSON.stringify(users));
                    alert("Đăng ký thành công! Vui lòng đăng nhập.");
                    registerForm.reset();
                    registerBox.style.display = 'none';
                    loginBox.style.display = 'flex';
                    document.getElementById('login-email').value = email;
                }
            }
        });
    };

    const setupSearchLogic = () => {
        const searchInput = document.getElementById('search-input');
        const searchSuggestions = document.getElementById('search-suggestions');
        
        if(!searchInput || !searchSuggestions) return;

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (!query) {
                searchSuggestions.style.display = 'none';
                return;
            }

            const results = globalPlantData.filter(plant => plant.name.toLowerCase().includes(query) || plant.category.toLowerCase().includes(query)).slice(0, 5);

            if (results.length > 0) {
                searchSuggestions.innerHTML = results.map(p => `
                    <a href="detail.html?id=${p.id}" class="suggestion-item" style="text-decoration: none; color: inherit; display: flex;">
                        <img src="${p.image_url}" alt="${p.name}">
                        <div class="suggestion-info">
                            <div class="suggestion-name">${p.name}</div>
                            <div class="suggestion-price">${formatPrice(p.price)}</div>
                        </div>
                    </a>
                `).join('');
                searchSuggestions.style.display = 'block';
            } else {
                searchSuggestions.innerHTML = `<div class="suggestion-empty">Không tìm thấy "${query}"</div>`;
                searchSuggestions.style.display = 'block';
            }
        });

        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim()) {
                searchSuggestions.style.display = 'block';
            }
        });

        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
                searchSuggestions.style.display = 'none';
            }
        });
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
    };

    const renderProducts = (plantData, containerId, showBadge = false) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';
        plantData.forEach(plant => {
            const card = document.createElement('a');
            card.href = `detail.html?id=${plant.id}`;
            card.className = 'product-card';
            card.style.textDecoration = 'none';
            let badgeHtml = showBadge ? `<div class="badge">Mới về</div>` : '';
            
            card.innerHTML = `
                ${badgeHtml}
                <img src="${plant.image_url}" alt="${plant.name}">
                <div class="product-name">${plant.name}</div>
                <div class="product-price">${formatPrice(plant.price)}</div>
            `;
            container.appendChild(card);
        });
    };

    const setupSliders = () => {
        const sliderIds = ['best-sellers', 'new-arrivals'];
        
        sliderIds.forEach(id => {
            const slider = document.getElementById(id);
            if (!slider) return;

            slider.style.display = 'flex';
            slider.style.overflowX = 'hidden';
            slider.style.scrollBehavior = 'smooth';
            slider.style.gap = '24px';
            slider.style.padding = '10px 0';

            Array.from(slider.children).forEach(child => {
                child.style.flex = '0 0 260px';
            });

            const wrapper = document.createElement('div');
            wrapper.style.position = 'relative';
            slider.parentNode.insertBefore(wrapper, slider);
            wrapper.appendChild(slider);

            const prevBtn = document.createElement('button');
            prevBtn.innerHTML = '&#10094;';
            const nextBtn = document.createElement('button');
            nextBtn.innerHTML = '&#10095;';

            const btnStyle = "position: absolute; top: 50%; transform: translateY(-50%); background: #2E6213; color: white; border: none; border-radius: 50%; width: 40px; height: 40px; font-size: 20px; cursor: pointer; z-index: 10; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 8px rgba(0,0,0,0.2); transition: 0.3s;";
            
            prevBtn.style.cssText = btnStyle + "left: -20px;";
            nextBtn.style.cssText = btnStyle + "right: -20px;";

            prevBtn.onmouseover = () => prevBtn.style.background = "#1f420c";
            prevBtn.onmouseout = () => prevBtn.style.background = "#2E6213";
            nextBtn.onmouseover = () => nextBtn.style.background = "#1f420c";
            nextBtn.onmouseout = () => nextBtn.style.background = "#2E6213";

            wrapper.appendChild(prevBtn);
            wrapper.appendChild(nextBtn);

            const cardWidth = 284;
            let autoScrollInterval;

            const startAutoScroll = () => {
                autoScrollInterval = setInterval(() => {
                    if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
                        slider.scrollLeft = 0;
                    } else {
                        slider.scrollLeft += cardWidth;
                    }
                }, 3000);
            };

            const stopAutoScroll = () => clearInterval(autoScrollInterval);

            startAutoScroll();

            wrapper.addEventListener('mouseenter', stopAutoScroll);
            wrapper.addEventListener('mouseleave', startAutoScroll);

            prevBtn.addEventListener('click', () => {
                if (slider.scrollLeft <= 0) {
                    slider.scrollLeft = slider.scrollWidth;
                } else {
                    slider.scrollLeft -= cardWidth;
                }
            });

            nextBtn.addEventListener('click', () => {
                if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
                    slider.scrollLeft = 0;
                } else {
                    slider.scrollLeft += cardWidth;
                }
            });
        });
    };

    const fetchPlantData = async () => {
        try {
            const response = await fetch('/api/plants');
            if (!response.ok) throw new Error('Error');
            globalPlantData = await response.json(); 
            
            renderProducts(globalPlantData.slice(0, 10), 'best-sellers', false);
            renderProducts(globalPlantData.slice(10, 20), 'new-arrivals', true);

            setupSliders();
        } catch (error) {
            const bestSellers = document.getElementById('best-sellers');
            const newArrivals = document.getElementById('new-arrivals');
            const errMsg = '<p style="padding: 24px; text-align: center; color: rgba(45, 44, 44, 0.8);">Không thể tải dữ liệu sản phẩm. Vui lòng thử lại sau.</p>';
            if (bestSellers) bestSellers.innerHTML = errMsg;
            if (newArrivals) newArrivals.innerHTML = errMsg;
        }
    };

    const setupMobileMenu = () => {
        const toggleBtn = document.getElementById('mobile-menu');
        const navMenu = document.getElementById('nav-links');

        if(toggleBtn && navMenu) {
            toggleBtn.addEventListener('click', () => {
                navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
                navMenu.style.flexDirection = 'column';
            });
        }
    };

    const setupOfferCards = () => {
        const offerButtons = document.querySelectorAll('.offer-card button');
        offerButtons.forEach(btn => {
            const text = btn.textContent;
            const match = text.match(/Nhập mã:\s*(.+)/);
            if (match) {
                const code = match[1].trim();
                let savedCoupons = JSON.parse(localStorage.getItem('savedCoupons')) || [];
                let usedCoupons = JSON.parse(localStorage.getItem('usedCoupons')) || [];

                if (usedCoupons.includes(code)) {
                    btn.textContent = "Đã sử dụng";
                    btn.style.background = "#D8E6C3";
                    btn.style.color = "#2E6213";
                    btn.style.cursor = "not-allowed";
                } else if (savedCoupons.includes(code)) {
                    btn.textContent = "Đã lấy mã";
                    btn.style.background = "#D8E6C3";
                    btn.style.color = "#2E6213";
                    btn.style.cursor = "not-allowed";
                }

                btn.addEventListener('click', () => {
                    let currentSaved = JSON.parse(localStorage.getItem('savedCoupons')) || [];
                    let currentUsed = JSON.parse(localStorage.getItem('usedCoupons')) || [];

                    if (currentUsed.includes(code)) {
                        alert(`Mã ${code} này bạn đã sử dụng rồi!`);
                        return;
                    }
                    if (currentSaved.includes(code)) {
                        alert(`Bạn đã lấy mã ${code} rồi!`);
                        return;
                    }

                    currentSaved.push(code);
                    localStorage.setItem('savedCoupons', JSON.stringify(currentSaved));
                    alert(`Đã lấy thành công mã giảm giá: ${code}`);
                    btn.textContent = "Đã lấy mã";
                    btn.style.background = "#D8E6C3";
                    btn.style.color = "#2E6213";
                    btn.style.cursor = "not-allowed";
                });
            }
        });
    };

    window.renderHeader = renderHeader;
    window.renderFooter = renderFooter;
    window.renderAuthModals = renderAuthModals;
    window.setupAuthLogic = setupAuthLogic;
    window.formatPrice = formatPrice;

    document.addEventListener('DOMContentLoaded', () => {
        renderHeader();
        renderFooter();
        renderAuthModals();
        setupAuthLogic();
        fetchPlantData().then(() => {
            setupSearchLogic();
        });
        setupMobileMenu();
        setupOfferCards();
    });
})();