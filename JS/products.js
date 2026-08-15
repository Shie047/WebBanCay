(() => {
    let allPlants = [];

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
    };

    const renderProductsByCategories = (plantsToRender) => {
        const container = document.getElementById('product-sections-container');
        container.innerHTML = '';

        if (plantsToRender.length === 0) {
            container.innerHTML = '<div style="padding: 40px; text-align: center; background: #fff; border-radius: 12px;">Không tìm thấy sản phẩm phù hợp với bộ lọc.</div>';
            return;
        }

        const grouped = plantsToRender.reduce((acc, plant) => {
            if (!acc[plant.category]) {
                acc[plant.category] = [];
            }
            acc[plant.category].push(plant);
            return acc;
        }, {});

        for (const [category, plants] of Object.entries(grouped)) {
            const section = document.createElement('div');
            section.className = 'product-category-section';
            
            let cardsHTML = plants.map(plant => `
                <a href="detail.html?id=${plant.id}" class="product-card" style="text-decoration: none;">
                    <div class="badge">Mới về</div>
                    <img src="${plant.image_url}" alt="${plant.name}">
                    <div class="product-name">Cây bán chạy</div>
                    <div class="product-price">${formatPrice(plant.price)}</div>
                </a>
            `).join('');

            section.innerHTML = `
                <div class="section-header">
                    <h2>${category}</h2>
                    <a href="#" class="view-all">Xem tất cả →</a>
                </div>
                <div class="product-list-scroll">
                    ${cardsHTML}
                </div>
            `;
            container.appendChild(section);
        }
    };

    const fetchAndInitProducts = async () => {
        try {
            const response = await fetch('../Json/DataPlant.json');
            if (!response.ok) throw new Error('Network error');
            allPlants = await response.json();
            
            renderProductsByCategories(allPlants);
        } catch (error) {
            console.error("Lỗi khi tải sản phẩm:", error);
            document.getElementById('product-sections-container').innerHTML = 
                '<div style="padding: 40px; text-align: center; background: #fff; border-radius: 12px;">Lỗi tải dữ liệu sản phẩm. Vui lòng thử lại sau.</div>';
        }
    };

    const setupFilters = () => {
        const btnApply = document.getElementById('btn-apply-filter');
        const btnClear = document.getElementById('btn-clear-filter');

        btnApply.addEventListener('click', () => {
            const selectedCategory = document.querySelector('input[name="category"]:checked').value;
            const selectedPrice = document.querySelector('input[name="price"]:checked').value;

            let filtered = allPlants;

            if (selectedCategory !== 'all') {
                filtered = filtered.filter(p => p.category === selectedCategory);
            }

            if (selectedPrice !== 'all') {
                const [min, max] = selectedPrice.split('-').map(Number);
                filtered = filtered.filter(p => p.price >= min && p.price <= max);
            }

            renderProductsByCategories(filtered);
        });

        btnClear.addEventListener('click', () => {
            document.querySelector('input[name="category"][value="all"]').checked = true;
            document.querySelector('input[name="price"][value="all"]').checked = true;
            
            renderProductsByCategories(allPlants);
        });
    };

    document.addEventListener('DOMContentLoaded', () => {
        if (typeof renderHeader === 'function') renderHeader();
        if (typeof renderFooter === 'function') renderFooter();
        if (typeof renderAuthModals === 'function') renderAuthModals();
        if (typeof setupAuthLogic === 'function') setupAuthLogic();
        
        fetchAndInitProducts().then(() => {
            setupFilters();
            if (typeof setupSearchLogic === 'function') setupSearchLogic();
        });
    });
})();