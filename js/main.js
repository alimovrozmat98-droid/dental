
        // Burger menyu funksiyalari
        const burgerMenu = document.getElementById('burgerMenu');
        const mobileMenu = document.getElementById('mobileMenu');
        const screenSizeElement = document.getElementById('screenSize');
        
        // Burger menyuni ochish/yopish
        burgerMenu.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            
            // Scrolling bloklash/yoqish
            if (mobileMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
        
        // Mobil menyudagi linklar bosilganda menyuni yopish
        const mobileLinks = document.querySelectorAll('.mobile-menu__link, .mobile-menu__button');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                burgerMenu.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
        
        // Ekran o'lchamini kuzatish
        function updateScreenSize() {
            screenSizeElement.textContent = `${window.innerWidth}px × ${window.innerHeight}px`;
        }
        
        // Dastlabki ekran o'lchamini ko'rsatish
        updateScreenSize();
        
        // Ekran o'lchami o'zgarganda yangilash
        window.addEventListener('resize', updateScreenSize);
        
        // Yon menyu tashqariga bosilganda yopish
        document.addEventListener('click', function(event) {
            if (mobileMenu.classList.contains('active') && 
                !mobileMenu.contains(event.target) && 
                !burgerMenu.contains(event.target)) {
                burgerMenu.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
