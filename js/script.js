// =========================================
// 1. PORTFOLIO CATEGORY FILTER LOGIC (Day 3)
// =========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            if (filterValue === 'all' || filterValue === itemCategory) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// =========================================
// 2. DARK / LIGHT THEME TOGGLE LOGIC
// =========================================
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    themeToggleBtn.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
});

// =========================================
// 3. INTERACTIVE PROJECT CASE STUDY MODAL
// =========================================
const modal = document.getElementById('project-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalTitle = document.getElementById('modal-title');
const modalClient = document.getElementById('modal-client');
const modalTools = document.getElementById('modal-tools');
const modalDesc = document.getElementById('modal-desc');

portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
        modalTitle.textContent = item.getAttribute('data-title');
        modalClient.textContent = item.getAttribute('data-client');
        modalTools.textContent = item.getAttribute('data-tools');
        modalDesc.textContent = item.getAttribute('data-desc');
        modal.style.display = 'flex';
    });
});

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// =========================================
// 4. LIVE PROJECT COST ESTIMATOR LOGIC
// =========================================
const serviceCheckboxes = document.querySelectorAll('.service-check');
const totalCostDisplay = document.getElementById('total-cost');
const totalDaysDisplay = document.getElementById('total-days');

serviceCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        let totalCost = 0;
        let totalDays = 0;

        serviceCheckboxes.forEach(box => {
            if (box.checked) {
                totalCost += parseInt(box.value);
                totalDays += parseInt(box.getAttribute('data-days'));
            }
        });

        totalCostDisplay.textContent = '₹' + totalCost.toLocaleString('en-IN');
        totalDaysDisplay.textContent = totalDays + ' Days';
    });
});
