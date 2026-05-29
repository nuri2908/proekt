// --------------------------------------------------
// 1. НАВИГАЦИЯ МЕЖДУ СТРАНИЦАМИ
// --------------------------------------------------
const navItems = document.querySelectorAll('.nav li');
const pages = document.querySelectorAll('.page');

navItems.forEach(item => {
    item.addEventListener('click', function() {
        const targetPage = this.getAttribute('data-page');
        
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
        
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById(targetPage).classList.add('active');
    });
});

// --------------------------------------------------
// 2. ОТМЕНА ЗАПИСЕЙ (с подтверждением)
// --------------------------------------------------
const cancelButtons = document.querySelectorAll('.btn-cancel');

cancelButtons.forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.card');
        
        const confirmCancel = confirm('Вы уверены, что хотите отменить эту запись?');
        
        if (confirmCancel) {
            card.style.opacity = '0';
            card.style.transform = 'translateX(30px)';
            card.style.transition = 'all 0.4s ease';
            
            setTimeout(() => {
                card.remove();
                checkEmptyAppointments();
            }, 400);
        }
    });
});

function checkEmptyAppointments() {
    const remainingCards = document.querySelectorAll('#appointmentsList .card');
    const emptyState = document.getElementById('emptyAppointments');
    
    if (remainingCards.length === 0) {
        emptyState.classList.remove('hidden');
    }
}

// --------------------------------------------------
// 3. ТАБЫ В МЕДИЦИНСКОЙ КАРТЕ
// --------------------------------------------------
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', function() {
        const targetTab = this.getAttribute('data-tab');
        
        tabButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        tabContents.forEach(content => content.classList.remove('active'));
        document.getElementById('tab-' + targetTab).classList.add('active');
    });
});

// --------------------------------------------------
// 4. ВАЛИДАЦИЯ ФОРМЫ ПРОФИЛЯ
// --------------------------------------------------
const profileForm = document.getElementById('profileForm');
const phoneInput = document.getElementById('phone');
const phoneError = document.getElementById('phoneError');
const successMessage = document.getElementById('successMessage');

profileForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    let isValid = true;
    
    const phoneValue = phoneInput.value.trim();
    const phoneRegex = /^\+7[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;
    
    if (!phoneRegex.test(phoneValue)) {
        phoneInput.classList.add('error');
        phoneError.classList.add('show');
        isValid = false;
    } else {
        phoneInput.classList.remove('error');
        phoneError.classList.remove('show');
    }
    
    if (isValid) {
        successMessage.classList.add('show');
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 3000);
    }
});

phoneInput.addEventListener('input', function() {
    if (phoneInput.classList.contains('error')) {
        const phoneValue = phoneInput.value.trim();
        const phoneRegex = /^\+7[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;
        
        if (phoneRegex.test(phoneValue)) {
            phoneInput.classList.remove('error');
            phoneError.classList.remove('show');
        }
    }
});