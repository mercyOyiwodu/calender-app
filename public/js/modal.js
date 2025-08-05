import { saveEvent, deleteEvent } from './events.js';
import { renderCalendar } from './calendar.js';

let selectedEvent = null;

function openNewEventModal(startDate, endDate, startTime, endTime) {
    selectedEvent = null;
    document.getElementById('modalTitle').textContent = 'New Event';
    document.getElementById('deleteEvent').style.display = 'none';
    
    document.getElementById('eventForm').reset();
    document.getElementById('eventId').value = '';
    
    if (startDate) {
        document.getElementById('startDate').value = startDate;
        document.getElementById('endDate').value = endDate || startDate;
    } else {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('startDate').value = today;
        document.getElementById('endDate').value = today;
    }
    
    if (startTime) {
        document.getElementById('startTime').value = startTime;
        document.getElementById('endTime').value = endTime || startTime;
    } else {
        const now = new Date();
        const currentHour = now.getHours().toString().padStart(2, '0');
        const currentMinute = now.getMinutes().toString().padStart(2, '0');
        document.getElementById('startTime').value = `${currentHour}:${currentMinute}`;
        document.getElementById('endTime').value = `${(parseInt(currentHour) + 1).toString().padStart(2, '0')}:${currentMinute}`;
    }
    
    // Set default color for new events
    document.getElementById('eventColor').value = '#4e73df';
    
    document.getElementById('eventModal').style.display = 'flex';
}

function openEditEventModal(event) {
    selectedEvent = event;
    document.getElementById('modalTitle').textContent = 'Edit Event';
    document.getElementById('deleteEvent').style.display = 'block';
    
    document.getElementById('eventId').value = event.id;
    document.getElementById('eventTitle').value = event.title;
    document.getElementById('eventDescription').value = event.description || '';
    document.getElementById('startDate').value = event.startDate;
    document.getElementById('startTime').value = event.startTime;
    document.getElementById('endDate').value = event.endDate;
    document.getElementById('endTime').value = event.endTime;
    document.getElementById('eventColor').value = event.color || '#4e73df';
    
    document.getElementById('eventModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('eventModal').style.display = 'none';
    selectedEvent = null;
}

function handleEventFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        id: document.getElementById('eventId').value,
        title: document.getElementById('eventTitle').value,
        description: document.getElementById('eventDescription').value,
        startDate: document.getElementById('startDate').value,
        startTime: document.getElementById('startTime').value,
        endDate: document.getElementById('endDate').value,
        endTime: document.getElementById('endTime').value,
        color: document.getElementById('eventColor').value
    };
    
    if (saveEvent(formData)) {
        closeModal();
        renderCalendar();
    }
}

function handleDeleteEvent() {
    if (selectedEvent && confirm('Are you sure you want to delete this event?')) {
        deleteEvent(selectedEvent.id);
        closeModal();
        renderCalendar();
    }
}

// Make functions available globally for HTML event handlers
window.openNewEventModal = openNewEventModal;
window.openEditEventModal = openEditEventModal;

export { closeModal, handleEventFormSubmit, handleDeleteEvent };