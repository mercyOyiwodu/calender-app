// Mobile-specific functionality for touch gestures and responsive interactions

class MobileHandler {
    constructor() {
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.touchEndX = 0;
        this.touchEndY = 0;
        this.minSwipeDistance = 50;
        this.isScrolling = false;
        
        this.init();
    }

    init() {
        this.setupMobileNavigation();
        this.setupTouchGestures();
        this.setupResponsiveModal();
        this.setupTouchFeedback();
    }

    setupMobileNavigation() {
        // Mobile navigation buttons
        const mobilePrevWeek = document.getElementById('mobilePrevWeek');
        const mobileToday = document.getElementById('mobileToday');
        const mobileNextWeek = document.getElementById('mobileNextWeek');
        const mobileNewEvent = document.getElementById('mobileNewEvent');

        // Connect mobile nav to existing functionality
        if (mobilePrevWeek) {
            mobilePrevWeek.addEventListener('click', () => {
                document.getElementById('prevWeek')?.click();
            });
        }

        if (mobileToday) {
            mobileToday.addEventListener('click', () => {
                document.getElementById('today')?.click();
            });
        }

        if (mobileNextWeek) {
            mobileNextWeek.addEventListener('click', () => {
                document.getElementById('nextWeek')?.click();
            });
        }

        if (mobileNewEvent) {
            mobileNewEvent.addEventListener('click', () => {
                document.getElementById('newEvent')?.click();
            });
        }
    }

    setupTouchGestures() {
        const calendarContainer = document.querySelector('.calendar-container');
        
        if (!calendarContainer) return;

        // Touch start
        calendarContainer.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
            this.touchStartY = e.changedTouches[0].screenY;
            this.isScrolling = false;
        }, { passive: true });

        // Touch move - detect if user is scrolling vertically
        calendarContainer.addEventListener('touchmove', (e) => {
            const touchMoveX = e.changedTouches[0].screenX;
            const touchMoveY = e.changedTouches[0].screenY;
            
            const deltaX = Math.abs(touchMoveX - this.touchStartX);
            const deltaY = Math.abs(touchMoveY - this.touchStartY);
            
            // If vertical movement is greater than horizontal, user is scrolling
            if (deltaY > deltaX) {
                this.isScrolling = true;
            }
        }, { passive: true });

        // Touch end - handle swipe gestures
        calendarContainer.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.touchEndY = e.changedTouches[0].screenY;
            
            if (!this.isScrolling) {
                this.handleSwipeGesture();
            }
        }, { passive: true });
    }

    handleSwipeGesture() {
        const deltaX = this.touchEndX - this.touchStartX;
        const deltaY = this.touchEndY - this.touchStartY;
        
        // Check if it's a horizontal swipe
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > this.minSwipeDistance) {
            if (deltaX > 0) {
                // Swipe right - go to previous week
                this.triggerSwipeAnimation('right');
                setTimeout(() => {
                    document.getElementById('prevWeek')?.click();
                }, 150);
            } else {
                // Swipe left - go to next week
                this.triggerSwipeAnimation('left');
                setTimeout(() => {
                    document.getElementById('nextWeek')?.click();
                }, 150);
            }
        }
    }

    triggerSwipeAnimation(direction) {
        const calendarContainer = document.querySelector('.calendar-container');
        if (!calendarContainer) return;

        // Add swipe animation class
        calendarContainer.style.transform = direction === 'left' ? 'translateX(-10px)' : 'translateX(10px)';
        calendarContainer.style.transition = 'transform 0.15s ease';
        
        setTimeout(() => {
            calendarContainer.style.transform = 'translateX(0)';
            setTimeout(() => {
                calendarContainer.style.transition = '';
            }, 150);
        }, 150);
    }

    setupResponsiveModal() {
        const modal = document.getElementById('eventModal');
        if (!modal) return;

        // Prevent body scroll when modal is open on mobile
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'style') {
                    const isVisible = modal.style.display === 'flex';
                    if (window.innerWidth <= 768) {
                        document.body.style.overflow = isVisible ? 'hidden' : '';
                    }
                }
            });
        });

        observer.observe(modal, { attributes: true });

        // Close modal on backdrop tap (mobile-friendly)
        modal.addEventListener('touchstart', (e) => {
            if (e.target === modal) {
                e.preventDefault();
                document.getElementById('closeModal')?.click();
            }
        });
    }

    setupTouchFeedback() {
        // Add haptic feedback for touch interactions (if supported)
        const addTouchFeedback = (element) => {
            element.addEventListener('touchstart', () => {
                // Haptic feedback for supported devices
                if (navigator.vibrate) {
                    navigator.vibrate(10); // Very short vibration
                }
                
                // Visual feedback
                element.style.transform = 'scale(0.95)';
                element.style.transition = 'transform 0.1s ease';
            }, { passive: true });

            element.addEventListener('touchend', () => {
                element.style.transform = '';
            }, { passive: true });
        };

        // Apply touch feedback to buttons
        document.querySelectorAll('.btn').forEach(addTouchFeedback);
        document.querySelectorAll('.event').forEach(addTouchFeedback);
        document.querySelectorAll('.day-header').forEach(addTouchFeedback);
    }

    // Utility method to check if device is mobile
    static isMobile() {
        return window.innerWidth <= 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }

    // Handle orientation change
    handleOrientationChange() {
        // Force layout recalculation after orientation change
        setTimeout(() => {
            window.dispatchEvent(new Event('resize'));
        }, 100);
    }
}

// Initialize mobile handler when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.mobileHandler = new MobileHandler();
    });
} else {
    window.mobileHandler = new MobileHandler();
}

// Handle orientation changes
window.addEventListener('orientationchange', () => {
    if (window.mobileHandler) {
        window.mobileHandler.handleOrientationChange();
    }
});

// Export for module usage
export default MobileHandler;