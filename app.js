document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Sticky Header & Back to Top & Scroll Spy
       ========================================================================== */
    const header = document.getElementById('main-header');
    const backToTopBtn = document.getElementById('back-to-top');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;

        // Sticky Header effect
        if (scrollPos > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top visibility
        if (scrollPos > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }

        // Scroll Spy (Highlight active navigation item)
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });


    /* ==========================================================================
       2. Mobile Navigation Toggle
       ========================================================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const toggleIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        
        // Toggle Icon between Bars and X
        if (navMenu.classList.contains('show')) {
            toggleIcon.classList.remove('fa-bars');
            toggleIcon.classList.add('fa-xmark');
        } else {
            toggleIcon.classList.remove('fa-xmark');
            toggleIcon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
            toggleIcon.classList.remove('fa-xmark');
            toggleIcon.classList.add('fa-bars');
        });
    });


    /* ==========================================================================
       3. Interactive Halls Filter
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const hallCards = document.querySelectorAll('.hall-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active tab button style
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            hallCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                    // Trigger reflow for transition
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // match CSS transition time
                }
            });
        });
    });


    /* ==========================================================================
       4. Cuisine Tab Switcher (Dynamic Menus)
       ========================================================================== */
    const cuisineTabBtns = document.querySelectorAll('.cuisine-tab-btn');
    const cuisineMenuBox = document.getElementById('cuisine-menu-box');

    const menusData = {
        wedding: [
            { name: "1. Gỏi Bò Bản Đôn Phục Vụ Kèm Bánh Phồng", type: "Khai vị" },
            { name: "2. Súp Hải Sâm Nấm Đông Cô Táo Đỏ", type: "Món súp" },
            { name: "3. Cá Tầm Đút Lò Xốt Bơ Tỏi Kèm Măng Tây", type: "Món chính 1" },
            { name: "4. Sườn Cừu Nướng Thảo Mộc Xốt Tiêu Xanh", type: "Món chính 2" },
            { name: "5. Lẩu Gà Tiềm Ớt Hiểm Phục Vụ Kèm Mì Sợi", type: "Món lẩu" },
            { name: "6. Chè Tổ Yến Hạt Sen Long Nhãn", type: "Tráng miệng" }
        ],
        event: [
            { name: "1. Salad Ức Vịt Xông Khói Xốt Dầu Giấm", type: "Khai vị" },
            { name: "2. Súp Tôm Chua Cay Kiểu Thái", type: "Món súp" },
            { name: "3. Phi Lê Cá Hồi Sốt Chanh Dây Kèm Khoai Tây Nghiền", type: "Món chính 1" },
            { name: "4. Bò Nướng Sốt Rượu Vang Đỏ Măng Tây", type: "Món chính 2" },
            { name: "5. Cơm Chiên Hải Sản Hoàng Kim", type: "Món phụ" },
            { name: "6. Rau Câu Lá Dứa Nước Cốt Dừa", type: "Tráng miệng" }
        ],
        vegetarian: [
            { name: "1. Gỏi Ngó Sen Đậu Hũ Non Sốt Mè Rang", type: "Khai vị" },
            { name: "2. Súp Bí Đỏ Hạt Sen Hạnh Nhân", type: "Món súp" },
            { name: "3. Đậu Hũ Tứ Xuyên Kèm Cơm Gạo Lứt", type: "Món chính 1" },
            { name: "4. Nấm Đùi Gà Kho Tiêu Xanh Bông Cải", type: "Món chính 2" },
            { name: "5. Lẩu Nấm Dưỡng Sinh Phục Vụ Kèm Mì Chay", type: "Món lẩu" },
            { name: "6. Trái Cây Thập Cẩm Ướp Lạnh", type: "Tráng miệng" }
        ]
    };

    cuisineTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            cuisineTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const menuType = btn.getAttribute('data-menu');
            const dishes = menusData[menuType];

            // Render dishes with fade-in effect
            cuisineMenuBox.style.opacity = '0';
            
            setTimeout(() => {
                let html = `<div class="menu-list active">`;
                dishes.forEach(dish => {
                    html += `
                        <div class="menu-item-dish">
                            <span class="dish-name">${dish.name}</span>
                            <span class="dish-type">${dish.type}</span>
                        </div>
                    `;
                });
                html += `</div>`;
                cuisineMenuBox.innerHTML = html;
                cuisineMenuBox.style.opacity = '1';
            }, 250);
        });
    });


    /* ==========================================================================
       5. Countdown Timer (Promotions)
       ========================================================================== */
    // Set deadline to 15 days from now
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 15);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference < 0) {
            document.getElementById('countdown-timer').innerHTML = "<p>Ưu đãi đã hết hạn! Vui lòng liên hệ để biết thêm chi tiết.</p>";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
    }

    // Run immediately and update every second
    updateCountdown();
    setInterval(updateCountdown, 1000);


    /* ==========================================================================
       6. Interactive Price Calculator
       ========================================================================== */
    const calcEventType = document.getElementById('calc-event-type');
    const calcTables = document.getElementById('calc-tables');
    const calcTablesVal = document.getElementById('calc-tables-val');
    
    // Addon Checkboxes
    const addDecor = document.getElementById('add-decor');
    const addMedia = document.getElementById('add-media');
    const addLed = document.getElementById('add-led');

    // Result Nodes
    const priceMenuTotal = document.getElementById('price-menu-total');
    const priceAddonsTotal = document.getElementById('price-addons-total');
    const priceTotal = document.getElementById('price-total');

    function formatCurrency(amount) {
        return amount.toLocaleString('vi-VN') + 'đ';
    }

    function calculateEstimate() {
        // Base price calculation
        const selectedOption = calcEventType.options[calcEventType.selectedIndex];
        const pricePerTable = parseInt(selectedOption.getAttribute('data-price'));
        const tablesCount = parseInt(calcTables.value);
        const menuCost = pricePerTable * tablesCount;

        // Addons cost calculation
        let addonsCost = 0;
        if (addDecor.checked) addonsCost += parseInt(addDecor.value);
        if (addMedia.checked) addonsCost += parseInt(addMedia.value);
        if (addLed.checked) addonsCost += parseInt(addLed.value);

        // Grand total
        const grandTotal = menuCost + addonsCost;

        // Render values
        calcTablesVal.innerText = `${tablesCount} bàn (${tablesCount * 10} khách)`;
        priceMenuTotal.innerText = formatCurrency(menuCost);
        priceAddonsTotal.innerText = formatCurrency(addonsCost);
        priceTotal.innerText = formatCurrency(grandTotal);
    }

    // Bind event listeners
    calcEventType.addEventListener('change', calculateEstimate);
    calcTables.addEventListener('input', calculateEstimate);
    addDecor.addEventListener('change', calculateEstimate);
    addMedia.addEventListener('change', calculateEstimate);
    addLed.addEventListener('change', calculateEstimate);

    // Initial run
    calculateEstimate();


    /* ==========================================================================
       7. Form Submission Handler (Mock API)
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const successMsg = document.getElementById('form-success-msg');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Retrieve form fields for validation / representation
        const name = document.getElementById('form-name').value;
        const phone = document.getElementById('form-phone').value;
        const email = document.getElementById('form-email').value;

        if (!name || !phone || !email) {
            alert('Vui lòng điền đầy đủ các thông tin bắt buộc.');
            return;
        }

        // Mock Submission state loading
        submitBtn.disabled = true;
        submitBtn.innerText = 'ĐANG GỬI YÊU CẦU...';

        setTimeout(() => {
            // Restore button state
            submitBtn.disabled = false;
            submitBtn.innerText = 'GỬI YÊU CẦU CHO CHÚNG TÔI';

            // Show success alert
            successMsg.classList.remove('hidden');
            contactForm.reset();

            // Recalculate range text to default after reset
            calcTables.value = 25;
            calculateEstimate();

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMsg.classList.add('hidden');
            }, 6000);

        }, 1200);
    });


    /* ==========================================================================
       8. FAQ Accordion Functionality
       ========================================================================== */
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const body = item.querySelector('.accordion-body');
            const isActive = item.classList.contains('active');

            // Collapse other open FAQs
            document.querySelectorAll('.accordion-item').forEach(i => {
                if (i !== item) {
                    i.classList.remove('active');
                    i.querySelector('.accordion-body').style.maxHeight = null;
                }
            });

            // Toggle active state
            if (!isActive) {
                item.classList.add('active');
                body.style.maxHeight = body.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                body.style.maxHeight = null;
            }
        });
    });


    /* ==========================================================================
       9. Hero Slideshow Auto Cycle
       ========================================================================== */
    const heroSlides = document.querySelectorAll('.hero-slide');
    if (heroSlides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 5000; // change slide every 5 seconds

        function nextSlide() {
            heroSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % heroSlides.length;
            heroSlides[currentSlide].classList.add('active');
        }

        setInterval(nextSlide, slideInterval);
    }

});
