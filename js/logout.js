// logout.js - Sweet Alert Logout Handler (Fixed Positioning)

// Custom Sweet Alert Styling with fixed positioning
const sweetAlertStyles = `
/* Custom Sweet Alert Styling for DataWarehouse Analytics */
:root {
    --swal2-zindex: 999999 !important;
}

.swal2-container {
    z-index: var(--swal2-zindex) !important;
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
}

.swal2-popup {
    background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
    border-radius: 1rem;
    border: 2px solid rgba(104, 97, 207, 0.2);
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.3);
    padding: 35px;
    font-family: 'Poppins', sans-serif;
    width: 420px !important;
    z-index: calc(var(--swal2-zindex) + 1) !important;
    position: relative !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    margin: 0 auto !important;
}

/* Fix for modal backdrop */
.swal2-backdrop-show {
    background: rgba(22, 27, 43, 0.95) !important;
    backdrop-filter: blur(5px) !important;
}

/* Title styling */
.swal2-title {
    color: #161b2b;
    font-size: 1.8rem;
    font-weight: 600;
    padding: 0;
    margin: 0 0 15px 0;
    text-align: center;
    z-index: calc(var(--swal2-zindex) + 2) !important;
    position: relative !important;
}

.swal2-title i {
    color: #6861cf;
    font-size: 2.5rem;
    display: block;
    margin-bottom: 15px;
}

/* Content styling */
.swal2-html-container {
    color: #495057;
    font-size: 1rem;
    line-height: 1.6;
    margin: 0 0 25px 0;
    padding: 0;
    text-align: center;
    z-index: calc(var(--swal2-zindex) + 2) !important;
    position: relative !important;
}

/* Actions styling */
.swal2-actions {
    margin: 25px 0 0 0;
    gap: 15px;
    justify-content: center;
    z-index: calc(var(--swal2-zindex) + 2) !important;
    position: relative !important;
}

/* Confirm button */
.swal2-confirm {
    background: linear-gradient(135deg, #6861cf 0%, #5651b8 100%);
    border: none;
    border-radius: 0.5rem;
    padding: 12px 35px;
    font-size: 1rem;
    font-weight: 500;
    font-family: 'Poppins', sans-serif;
    box-shadow: 0 5px 20px rgba(104, 97, 207, 0.4);
    transition: all 0.3s ease;
    min-width: 140px;
    position: relative !important;
    z-index: calc(var(--swal2-zindex) + 3) !important;
}

.swal2-confirm:hover {
    background: linear-gradient(135deg, #5651b8 0%, #4844a0 100%);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(104, 97, 207, 0.5);
}

/* Cancel button */
.swal2-cancel {
    background: linear-gradient(135deg, #6c757d 0%, #5a6268 100%);
    border: none;
    border-radius: 0.5rem;
    padding: 12px 35px;
    font-size: 1rem;
    font-weight: 500;
    font-family: 'Poppins', sans-serif;
    transition: all 0.3s ease;
    min-width: 140px;
    position: relative !important;
    z-index: calc(var(--swal2-zindex) + 3) !important;
}

.swal2-cancel:hover {
    background: linear-gradient(135deg, #5a6268 0%, #495057 100%);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(108, 117, 125, 0.3);
}

/* Icon styling */
.swal2-icon {
    margin: 0 auto 20px;
    transform: scale(1.1);
    border-width: 3px;
    z-index: calc(var(--swal2-zindex) + 2) !important;
    position: relative !important;
}

.swal2-icon.swal2-warning {
    border-color: #ffc107;
    color: #ffc107;
}

.swal2-icon.swal2-success {
    border-color: #28a745;
    color: #28a745;
}

.swal2-icon.swal2-info {
    border-color: #17a2b8;
    color: #17a2b8;
}

.swal2-icon-content {
    font-size: 3rem;
    font-weight: normal;
}

/* Toast notification positioning */
.swal2-toast-container {
    z-index: 9999999 !important;
    position: fixed !important;
    top: 20px !important;
    right: 20px !important;
    left: auto !important;
    bottom: auto !important;
    width: auto !important;
}

.swal2-toast {
    z-index: 9999999 !important;
    position: relative !important;
    top: 0 !important;
    right: 0 !important;
    transform: none !important;
    margin: 0 0 10px 0 !important;
}

/* Animation for modal */
@keyframes modalSlideIn {
    from {
        opacity: 0;
        transform: translateY(-50%) scale(0.95);
    }
    to {
        opacity: 1;
        transform: translateY(-50%) scale(1);
    }
}

.swal2-show {
    animation: modalSlideIn 0.3s ease-out !important;
}

/* Timer progress bar */
.swal2-timer-progress-bar {
    background: rgba(104, 97, 207, 0.4);
    height: 4px !important;
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 100% !important;
    z-index: calc(var(--swal2-zindex) + 1) !important;
}

/* Custom container for logout info */
.logout-info-container {
    background: rgba(104, 97, 207, 0.08);
    border-radius: 0.75rem;
    padding: 20px;
    margin: 20px 0;
    border-left: 4px solid #6861cf;
    z-index: calc(var(--swal2-zindex) + 2) !important;
    position: relative !important;
}

.logout-info-item {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
    padding: 10px;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 0.5rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    z-index: calc(var(--swal2-zindex) + 3) !important;
    position: relative !important;
}

.logout-info-item:last-child {
    margin-bottom: 0;
}

.logout-info-icon {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, #6861cf, #8a84e3);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1rem;
    flex-shrink: 0;
    z-index: calc(var(--swal2-zindex) + 4) !important;
    position: relative !important;
}

.logout-info-text {
    flex: 1;
    z-index: calc(var(--swal2-zindex) + 4) !important;
    position: relative !important;
}

.logout-info-label {
    font-size: 0.85rem;
    color: #6c757d;
    margin-bottom: 2px;
}

.logout-info-value {
    font-weight: 600;
    color: #161b2b;
    font-size: 1rem;
}

/* Responsive design */
@media (max-width: 576px) {
    .swal2-popup {
        width: 90% !important;
        padding: 25px 20px;
        margin: 20px auto !important;
    }
    
    .swal2-title {
        font-size: 1.5rem;
    }
    
    .swal2-title i {
        font-size: 2rem;
    }
    
    .swal2-html-container {
        font-size: 0.95rem;
    }
    
    .swal2-actions {
        flex-direction: column;
        width: 100%;
    }
    
    .swal2-confirm,
    .swal2-cancel {
        width: 100%;
        padding: 12px;
    }
    
    .logout-info-item {
        flex-direction: column;
        text-align: center;
        gap: 8px;
    }
    
    .logout-info-text {
        width: 100%;
    }
}

/* Toast notification styling */
.swal2-toast {
    background: linear-gradient(135deg, #161b2b 0%, #6861cf 100%) !important;
    border: none !important;
    border-radius: 0.5rem !important;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3) !important;
    padding: 15px 20px !important;
    min-height: auto !important;
}

.swal2-toast .swal2-title {
    color: white !important;
    font-size: 1rem !important;
    font-weight: 500 !important;
    margin: 0 !important;
}

.swal2-toast .swal2-html-container {
    color: rgba(255, 255, 255, 0.9) !important;
    font-size: 0.9rem !important;
    margin: 5px 0 0 0 !important;
}

/* Loading spinner */
.logout-spinner {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 3px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    border-top-color: white;
    animation: spin 1s linear infinite;
    margin-right: 10px;
    vertical-align: middle;
    z-index: calc(var(--swal2-zindex) + 5) !important;
    position: relative !important;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

/* Fix for any conflicting z-index in parent containers */
body.swal2-shown {
    overflow: hidden !important;
}

/* Ensure modal is above everything */
body > .swal2-container {
    z-index: 999999 !important;
}

/* Fix for iframe overlays */
iframe {
    z-index: 1 !important;
}

/* Ensure other elements don't overlap */
.modal, 
.dropdown-menu,
.navbar,
.sidebar {
    z-index: 1000 !important;
}
`;

// Function to force z-index on all swal elements
function forceZIndex() {
    // Wait a bit for DOM to be ready
    setTimeout(() => {
        const swalContainers = document.querySelectorAll('.swal2-container');
        swalContainers.forEach(container => {
            container.style.zIndex = '999999';
            container.style.position = 'fixed';
        });
        
        const swalPopups = document.querySelectorAll('.swal2-popup');
        swalPopups.forEach(popup => {
            popup.style.zIndex = '9999999';
        });
    }, 10);
}

// Add custom styles to document
function addSweetAlertStyles() {
    if (!document.querySelector('#sweet-alert-custom-styles')) {
        const styleElement = document.createElement('style');
        styleElement.id = 'sweet-alert-custom-styles';
        styleElement.textContent = sweetAlertStyles;
        document.head.appendChild(styleElement);
        
        // Also add important CSS rule to body
        document.body.classList.add('swal2-height-auto');
    }
}

// Initialize Sweet Alert with custom configuration
function initializeSweetAlert() {
    // Set global Sweet Alert defaults with high z-index
    Swal.mixin({
        customClass: {
            container: 'custom-swal-container',
            popup: 'custom-swal-popup',
            title: 'custom-swal-title',
            htmlContainer: 'custom-swal-text',
            actions: 'custom-swal-actions',
            confirmButton: 'custom-swal-confirm',
            cancelButton: 'custom-swal-cancel',
            icon: 'custom-swal-icon'
        },
        showClass: {
            popup: 'swal2-show'
        },
        hideClass: {
            popup: 'swal2-hide'
        }
    });
}

// Enhanced confirm logout function with fixed positioning
function confirmLogout() {
    addSweetAlertStyles();
    forceZIndex();
    
    const sessionInfo = getSessionInfo();
    const currentTime = new Date();
    
    // First, close any open dropdowns or modals
    closeAllOverlays();
    
    // Force body scroll lock
    document.body.style.overflow = 'hidden';
    
    Swal.fire({
        title: '<i class="fas fa-sign-out-alt"></i><div>Konfirmasi Logout</div>',
        html: `
            <div style="text-align: center; position: relative; z-index: 9999999;">
                <p style="margin-bottom: 20px; color: #495057;">
                    Apakah Anda yakin ingin keluar dari sistem DataWarehouse Analytics?
                </p>
                
                <div class="logout-info-container" style="position: relative; z-index: 9999999;">
                    <div class="logout-info-item">
                        <div class="logout-info-icon">
                            <i class="fas fa-user"></i>
                        </div>
                        <div class="logout-info-text">
                            <div class="logout-info-label">User Account</div>
                            <div class="logout-info-value">${sessionInfo.username}</div>
                        </div>
                    </div>
                    
                    <div class="logout-info-item">
                        <div class="logout-info-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="logout-info-text">
                            <div class="logout-info-label">Waktu Saat Ini</div>
                            <div class="logout-info-value">${formatTime(currentTime)}</div>
                        </div>
                    </div>
                    
                    <div class="logout-info-item">
                        <div class="logout-info-icon">
                            <i class="fas fa-calendar"></i>
                        </div>
                        <div class="logout-info-text">
                            <div class="logout-info-label">Tanggal</div>
                            <div class="logout-info-value">${formatDate(currentTime)}</div>
                        </div>
                    </div>
                </div>
                
                <p style="font-size: 0.9rem; color: #6c757d; margin-top: 15px; position: relative; z-index: 9999999;">
                    <i class="fas fa-info-circle me-2"></i>
                    Anda akan diarahkan ke halaman login setelah logout.
                </p>
            </div>
        `,
        icon: 'none',
        iconColor: '#6861cf',
        showCancelButton: true,
        confirmButtonText: '<i class="fas fa-check-circle me-2"></i>Ya, Logout',
        cancelButtonText: '<i class="fas fa-times-circle me-2"></i>Batal',
        reverseButtons: true,
        focusCancel: true,
        backdrop: `
            rgba(22, 27, 43, 0.98)
            url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236861cf' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
            left top
        `,
        allowOutsideClick: false,
        allowEscapeKey: false,
        showLoaderOnConfirm: true,
        heightAuto: false,
        customContainerClass: 'swal2-top',
        didOpen: () => {
            // Force high z-index on open
            const container = document.querySelector('.swal2-container');
            if (container) {
                container.style.zIndex = '9999999';
                container.style.position = 'fixed';
            }
            
            const popup = document.querySelector('.swal2-popup');
            if (popup) {
                popup.style.zIndex = '99999999';
            }
        },
        preConfirm: () => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    localStorage.removeItem('loginTime');
                    localStorage.removeItem('userSession');
                    resolve({ success: true });
                }, 1500);
            });
        }
    }).then((result) => {
        // Restore body scroll
        document.body.style.overflow = '';
        
        if (result.isConfirmed) {
            // Show success message at the top
            Swal.fire({
                title: '<i class="fas fa-check-circle"></i><div>Logout Berhasil</div>',
                html: `
                    <div style="text-align: center; position: relative; z-index: 9999999;">
                        <p style="margin-bottom: 20px; color: #28a745;">
                            <strong>Anda telah berhasil keluar dari sistem.</strong>
                        </p>
                        
                        <div style="margin: 25px 0;">
                            <div style="display: inline-block; position: relative;">
                                <div class="logout-spinner"></div>
                                <div style="display: inline-block; margin-left: 10px; font-size: 1.2rem; color: #6861cf;">
                                    <i class="fas fa-chart-bar"></i>
                                </div>
                            </div>
                        </div>
                        
                        <p style="font-size: 0.9rem; color: #6c757d;">
                            Mengarahkan ke halaman login...
                        </p>
                    </div>
                `,
                icon: 'success',
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
                heightAuto: false,
                customContainerClass: 'swal2-top',
                willClose: () => {
                    window.location.href = 'login.html';
                }
            });
        } else if (result.dismiss === Swal.DismissReason.cancel) {
            // Show toast at the top-right
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'info',
                title: 'Logout Dibatalkan',
                text: 'Anda tetap masuk di sistem.',
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                customClass: {
                    container: 'swal2-top'
                }
            });
        }
    });
}

// Helper functions
function closeAllOverlays() {
    // Close Bootstrap modals
    const modals = document.querySelectorAll('.modal.show');
    modals.forEach(modal => {
        const bsModal = bootstrap.Modal.getInstance(modal);
        if (bsModal) {
            bsModal.hide();
        }
    });
    
    // Close dropdowns
    const dropdowns = document.querySelectorAll('.dropdown-menu.show');
    dropdowns.forEach(dropdown => {
        const bsDropdown = bootstrap.Dropdown.getInstance(dropdown.parentElement);
        if (bsDropdown) {
            bsDropdown.hide();
        }
    });
    
    // Remove any fixed elements that might overlap
    const fixedElements = document.querySelectorAll('.fixed-top, .sticky-top');
    fixedElements.forEach(el => {
        el.style.zIndex = '1000';
    });
}

function getSessionInfo() {
    return {
        username: 'Admin',
        loginTime: localStorage.getItem('loginTime') || new Date().toLocaleTimeString('id-ID'),
        sessionDuration: '2 jam 30 menit',
        ipAddress: '192.168.1.100',
        lastActivity: 'Beberapa menit yang lalu'
    };
}

function formatTime(date) {
    return date.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

function formatDate(date) {
    return date.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    addSweetAlertStyles();
    initializeSweetAlert();
    
    // Add high z-index to logout buttons
    const logoutButtons = document.querySelectorAll('[onclick*="logout"]');
    logoutButtons.forEach(button => {
        button.style.position = 'relative';
        button.style.zIndex = '1000';
        
        button.addEventListener('click', function(e) {
            // Prevent any other click handlers
            e.stopPropagation();
            
            // Ensure body is scrollable
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Store login time
    if (!localStorage.getItem('loginTime')) {
        localStorage.setItem('loginTime', new Date().toLocaleTimeString('id-ID'));
    }
});

// Add CSS for button pulse
const pulseAnimation = `
@keyframes pulse {
    0% {
        box-shadow: 0 0 0 0 rgba(104, 97, 207, 0.4);
    }
    70% {
        box-shadow: 0 0 0 10px rgba(104, 97, 207, 0);
    }
    100% {
        box-shadow: 0 0 0 0 rgba(104, 97, 207, 0);
    }
}

.logout-button-pulse {
    animation: pulse 2s infinite;
    position: relative;
    z-index: 1000;
}

/* Ensure body doesn't have overflow issues */
body.swal2-shown:not(.swal2-no-backdrop) {
    overflow: hidden !important;
    height: 100% !important;
}
`;

// Add animation styles
if (!document.querySelector('#button-animations')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'button-animations';
    styleEl.textContent = pulseAnimation;
    document.head.appendChild(styleEl);
}

// Global function to ensure z-index
window.ensureSwalOnTop = function() {
    forceZIndex();
};