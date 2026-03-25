// --- Theme Toggle Logic ---
const themeBtn = document.getElementById('theme-btn');
const headerThemeBtn = document.getElementById('header-theme-btn');

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    
    // Update icons
    const isDark = document.body.classList.contains('dark-mode');
    const iconClass = isDark ? 'bx-sun' : 'bx-moon';
    
    if(themeBtn) {
        themeBtn.innerHTML = `<i class='bx ${iconClass}'></i>`;
    }
    if(headerThemeBtn) {
        headerThemeBtn.className = `bx ${iconClass} theme-toggle-icon`;
    }

    // Save preference
    localStorage.setItem('parksmart-theme', isDark ? 'dark' : 'light');
}

if(themeBtn) themeBtn.addEventListener('click', toggleTheme);
if(headerThemeBtn) headerThemeBtn.addEventListener('click', toggleTheme);

// Load saved theme
const savedTheme = localStorage.getItem('parksmart-theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    const iconClass = 'bx-sun';
    if(themeBtn) themeBtn.innerHTML = `<i class='bx ${iconClass}'></i>`;
    if(headerThemeBtn) headerThemeBtn.className = `bx ${iconClass} theme-toggle-icon`;
}

// --- Login Switch Tabs Logic ---
function switchLoginTab(tab) {
    // Buttons
    document.getElementById('tab-credentials').classList.remove('active');
    document.getElementById('tab-qr').classList.remove('active');
    document.getElementById('tab-admin').classList.remove('active');
    
    // Content Views
    document.getElementById('credentials-content').classList.add('hidden');
    document.getElementById('qr-content').classList.add('hidden');
    document.getElementById('admin-content').classList.add('hidden');
    
    // Activate target
    if (tab === 'credentials') {
        document.getElementById('tab-credentials').classList.add('active');
        document.getElementById('credentials-content').classList.remove('hidden');
    } else if (tab === 'qr') {
        document.getElementById('tab-qr').classList.add('active');
        document.getElementById('qr-content').classList.remove('hidden');
    } else if (tab === 'admin') {
        document.getElementById('tab-admin').classList.add('active');
        document.getElementById('admin-content').classList.remove('hidden');
    }
}

// --- Navigation Logic ---
const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
const pageViews = document.querySelectorAll('.page-view');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all nav items
        navItems.forEach(nav => nav.classList.remove('active'));
        
        // Add active class to clicked item
        item.classList.add('active');
        
        // Hide all views
        pageViews.forEach(view => view.classList.add('hidden'));
        
        // Show target view
        const targetId = item.getAttribute('data-target');
        const targetView = document.getElementById(targetId);
        if (targetView) {
            targetView.classList.remove('hidden');
        }

        // Update top header title based on active nav item text
        const pageTitle = document.getElementById('page-title');
        pageTitle.innerText = item.innerText.trim();
    });
});

// --- Auth Simulation Logic ---
function simulateLogin(role) {
    if (role === 'admin') {
        document.body.className = 'role-admin';
        document.getElementById('top-user-greeting').innerText = 'Welcome, System Admin';
        // Go to specific view, maybe Dashboard
        document.querySelector('[data-target="dashboard-view"]').click();
    } else {
        document.body.className = 'role-student';
        document.getElementById('top-user-greeting').innerText = 'Welcome, Student';
        // Hide admin tabs if currently selected
        document.querySelector('[data-target="dashboard-view"]').click();
    }

    // Preserve dark mode if needed
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    // Show dashboard, hide login
    document.getElementById('login-container').classList.add('hidden');
    document.getElementById('dashboard-container').classList.remove('hidden');
    
    // Hide floating theme button since header has one
    if(themeBtn) themeBtn.style.display = 'none';
}

function logout() {
    // Show login, hide dashboard
    document.getElementById('dashboard-container').classList.add('hidden');
    document.getElementById('login-container').classList.remove('hidden');
    
    // Restore floating theme button
    if(themeBtn) themeBtn.style.display = 'flex';
}

// Check initial state for theme button visibility
if (!document.getElementById('login-container').classList.contains('hidden')) {
    if(themeBtn) themeBtn.style.display = 'flex';
}

// --- Admin Modal Logic ---
function openUserModal(name, course) {
    document.getElementById('edit-user-name').value = name;
    document.getElementById('edit-user-course').value = course;
    document.getElementById('edit-user-modal').classList.remove('hidden');
}

function openSlotModal(slotId) {
    document.getElementById('edit-slot-id').value = slotId;
    document.getElementById('edit-slot-modal').classList.remove('hidden');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

function saveUserEdit() {
    alert("User changes have been saved successfully!");
    closeModal('edit-user-modal');
}

function saveSlotEdit() {
    alert("Slot changes have been saved successfully!");
    closeModal('edit-slot-modal');
}
