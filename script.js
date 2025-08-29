document.addEventListener('DOMContentLoaded', function () {
    const filterButton = document.querySelector('.filter-button');
    const filterMenu = document.querySelector('.filter-menu-container');
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox');
    const applyButton = document.querySelectorAll('.apply-filter-btn');
    const filterCloseButton = document.querySelectorAll('.filter-close-btn');
    const emailInput = document.querySelectorAll('.email-input');
    const submitButton = document.querySelectorAll('.submit-button');
    const warning = document.getElementById('warning-text');
    const inputEl = document.querySelector('.email-input');
    const searchCloseButton = document.querySelector('.search-close-icon');
    const searchMenu = document.querySelector('.search-panel-container');
    const searchIcon = document.querySelector('.search-icon');

    searchIcon.addEventListener('click', function () {
        searchMenu.classList.remove('unvisible');
    });
    searchCloseButton.addEventListener('click', function () {
        searchMenu.classList.add('unvisible');
    });
    submitButton.forEach(btn => btn.addEventListener('click', e => {
        e.preventDefault();
        const emailInputText = (emailInput[0]?.value || '').trim().toLowerCase();

        if (emailInputText === '') {
            warning.textContent = 'field cannot be left blank';
            inputEl.classList.add('red-border-bottom');
            return;
        }
        if (!emailInputText.endsWith('.com')) {
            warning.textContent = 'Please enter a valid email address.';
            inputEl.classList.add('red-border-bottom');
            return;
        }
        if (emailInputText.length > 30) {
            warning.textContent = 'The email is too long.';
            inputEl.classList.add('red-border-bottom');
            return;
        }
        if (!emailInputText.includes('@')) {
            warning.textContent = 'Is there no "@" sign in your email?';
            inputEl.classList.add('red-border-bottom');
            return;
        }
        else {
            warning.textContent = 'Enterance is successful.. :)';
            inputEl.classList.remove('red-border-bottom');
            return;
        }
        warning.textContent = ''; // geçerli ise uyarıyı temizle
    }));


    filterButton.addEventListener('click', function () {
        filterMenu.classList.add('show');

    });
    document.querySelectorAll('.apply-filter-btn, .filter-button').forEach(btn => {
        btn.addEventListener('click', () => {
            // Seçili filtreleri topla
            const filters = { category: [], price: [] };
            document.querySelectorAll('.filter-options').forEach(g => {
                const type = g.dataset.filter; // "category" | "price"
                g.querySelectorAll('.filter-option').forEach(o => {
                    if (o.querySelector('.filter-checkbox').innerText === '✓') {
                        filters[type].push(o.dataset.value);
                    }
                });
            });
            console.log(filters);
            // Ürünleri filtrele
            document.querySelectorAll('.products-list-item').forEach(item => {
                const cat = item.querySelector('.product-category-text').innerText.trim().toLowerCase();
                const price = parseInt(item.querySelector('.product-price-text').innerText.replace(/[^0-9]/g, ''));
                const catOk = !filters.category.length || filters.category.includes(cat);
                const priceOk = !filters.price.length || filters.price.some(r => {
                    const [min, max] = r.split('-').map(Number);
                    return price >= min && price <= max;
                });
                item.classList.toggle('unvisible', !(catOk && priceOk));
            });
        });
    });
    filterCloseButton.forEach(btn => btn.addEventListener('click', () => {
        filterMenu.classList.remove('show');
    }));

    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('click', function () {
            if (checkbox.innerText === '✓') {
                checkbox.innerText = '';
            } else {
                checkbox.innerText = '✓';
            }
        });
    });

    // Hamburger menü elementi
    const hamburgerIcon = document.getElementById('hamburger');
    const hamburgerMenu = document.querySelector('.independent-hamburger-menu');
    const body = document.body;
    const mainContent = document.querySelector('body > *:not(.independent-hamburger-menu)');

    // Overlay oluştur
    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);

    // Kapatma butonu oluştur ve ekle
    const closeButton = document.createElement('button');
    closeButton.className = 'menu-close';
    closeButton.innerHTML = '×';
    hamburgerMenu.appendChild(closeButton);

    // Menüyü aç/kapat
    function toggleMenu() {
        hamburgerMenu.classList.toggle('show');
        overlay.classList.toggle('show');
        body.classList.toggle('menu-open');

        if (mainContent) {
            mainContent.classList.toggle('menu-open');
        }
    }

    // Hamburger ikonu tıklama
    hamburgerIcon.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleMenu();
    });

    // Kapatma butonu tıklama
    closeButton.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleMenu();
    });

    // Overlay tıklama - menüyü kapat
    overlay.addEventListener('click', function () {
        toggleMenu();
    });


    // Menü item'larına tıklama olayı ekle
    const menuItems = document.querySelectorAll('.hamburger-menu li');
    menuItems.forEach(function (item) {
        item.addEventListener('click', function () {
            console.log('Seçilen kategori:', this.textContent);
            // Burada kategori değişikliği yapabilirsiniz
            toggleMenu(); // Menüyü kapat
        });
    });
});

// Responsive kontrol - ekran boyutu değiştiğinde menüyü kapat
window.addEventListener('resize', function () {
    if (window.innerWidth > 700) {
        const hamburgerMenu = document.querySelector('.independent-hamburger-menu');
        const overlay = document.querySelector('.menu-overlay');
        const body = document.body;

        if (hamburgerMenu.classList.contains('show')) {
            hamburgerMenu.classList.remove('show');
            overlay.classList.remove('show');
            body.classList.remove('menu-open');
        }
    }
});