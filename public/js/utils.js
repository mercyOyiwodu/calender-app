// Helper functions used across the application

function formatDate(date, options = {}) {
    if (!date) return '';
    
    if (typeof date === 'string') {
        date = new Date(date);
    }
    
    const defaultOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString([], {...defaultOptions, ...options});
}

function formatTime(timeString) {
    if (!timeString) return '';
    
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function updateClock() {
    const now = new Date();
    const clockElement = document.getElementById('realTimeClock');
    if (clockElement) {
        clockElement.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
}

// Initialize clock and update every second
updateClock();
setInterval(updateClock, 1000);

export { formatDate, formatTime, updateClock };