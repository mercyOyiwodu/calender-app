import { renderCalendar } from './calendar.js';
import { closeModal, handleEventFormSubmit, handleDeleteEvent } from './modal.js';

function init() {
    renderCalendar();
    
    // Event listeners
    document.getElementById('prevWeek').addEventListener('click', () => {
        currentDate.setDate(currentDate.getDate() - 7);
        renderCalendar();
    });
    
    document.getElementById('nextWeek').addEventListener('click', () => {
        currentDate.setDate(currentDate.getDate() + 7);
        renderCalendar();
    });
    
    document.getElementById('today').addEventListener('click', () => {
        currentDate = new Date();
        renderCalendar();
    });
    
    document.getElementById('newEvent').addEventListener('click', () => openNewEventModal());
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('eventForm').addEventListener('submit', handleEventFormSubmit);
    document.getElementById('deleteEvent').addEventListener('click', handleDeleteEvent);
    document.getElementById('viewType').addEventListener('change', renderCalendar);
    
    document.getElementById('eventModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('eventModal')) {
            closeModal();
        }
    });
}

document.addEventListener('DOMContentLoaded', init);