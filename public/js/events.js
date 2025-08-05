import { formatDate, formatTime } from './utils.js';
import { currentDate } from './calendar.js';

// Database simulation using localStorage
const db = {
    events: JSON.parse(localStorage.getItem('calendarEvents')) || [],
    
    save: function() {
        localStorage.setItem('calendarEvents', JSON.stringify(this.events));
    },
    
    refresh: function() {
        this.events = JSON.parse(localStorage.getItem('calendarEvents')) || [];
    },
    
    addEvent: function(event) {
        event.id = Date.now().toString();
        this.events.push(event);
        this.save();
        return event;
    },
    
    updateEvent: function(id, updates) {
        const index = this.events.findIndex(e => e.id === id);
        if (index !== -1) {
            this.events[index] = {...this.events[index], ...updates};
            this.save();
            return this.events[index];
        }
        return null;
    },
    
    deleteEvent: function(id) {
        const index = this.events.findIndex(e => e.id === id);
        if (index !== -1) {
            this.events.splice(index, 1);
            this.save();
            return true;
        }
        return false;
    },
    
    getEventsInRange: function(startDate, endDate) {
        return this.events.filter(event => {
            const eventStart = new Date(event.startDate + 'T' + event.startTime);
            const eventEnd = new Date(event.endDate + 'T' + event.endTime);
            return (eventStart < endDate && eventEnd > startDate);
        });
    }
};

function renderEvents() {
    const viewType = document.getElementById('viewType').value;
    let startDate, endDate;
    
    if (viewType === 'week') {
        startDate = new Date(currentDate);
        startDate.setDate(currentDate.getDate() - currentDate.getDay());
        endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + 7);
    } else if (viewType === 'day') {
        startDate = new Date(currentDate);
        startDate.setHours(0, 0, 0, 0);
        endDate = new Date(currentDate);
        endDate.setHours(23, 59, 59, 999);
    } else {
        return;
    }
    
    const events = db.getEventsInRange(startDate, endDate);
    
    events.forEach(event => {
        const eventStart = new Date(event.startDate + 'T' + event.startTime);
        const eventEnd = new Date(event.endDate + 'T' + event.endTime);
        
        if (viewType === 'week') {
            const dayOfWeek = eventStart.getDay();
            const startMinutes = eventStart.getHours() * 60 + eventStart.getMinutes();
            const endMinutes = eventEnd.getHours() * 60 + eventEnd.getMinutes();
            const durationMinutes = endMinutes - startMinutes;
            
            const top = (startMinutes / 30) * 60;
            const height = (durationMinutes / 30) * 60;
            
            const eventElement = createEventElement(event);
            eventElement.style.gridColumn = (dayOfWeek + 2).toString();
            eventElement.style.top = `${top}px`;
            eventElement.style.height = `${height}px`;
            eventElement.style.backgroundColor = event.color || '#4e73df';
            
            document.getElementById('calendarBody').appendChild(eventElement);
        } else if (viewType === 'day' && eventStart.getDate() === currentDate.getDate()) {
            const startMinutes = eventStart.getHours() * 60 + eventStart.getMinutes();
            const endMinutes = eventEnd.getHours() * 60 + eventEnd.getMinutes();
            const durationMinutes = endMinutes - startMinutes;
            
            const top = (startMinutes / 30) * 60;
            const height = (durationMinutes / 30) * 60;
            
            const eventElement = createEventElement(event);
            eventElement.style.gridColumn = '2';
            eventElement.style.top = `${top}px`;
            eventElement.style.height = `${height}px`;
            eventElement.style.backgroundColor = event.color || '#4e73df';
            
            document.getElementById('calendarBody').appendChild(eventElement);
        }
    });
}

function createEventElement(event) {
    const eventElement = document.createElement('div');
    eventElement.className = 'event';
    eventElement.dataset.eventId = event.id;
    
    // Apply the event color as background
    if (event.color) {
        eventElement.style.backgroundColor = event.color;
        eventElement.style.borderLeftColor = event.color;
    } else {
        // Fallback color if no color is set
        eventElement.style.backgroundColor = '#4e73df';
    }
    
    const titleElement = document.createElement('div');
    titleElement.className = 'event-title';
    titleElement.textContent = event.title;
    
    const timeElement = document.createElement('div');
    timeElement.className = 'event-time';
    timeElement.textContent = `${formatTime(event.startTime)} - ${formatTime(event.endTime)}`;
    
    eventElement.appendChild(titleElement);
    eventElement.appendChild(timeElement);
    
    eventElement.addEventListener('click', (e) => {
        e.stopPropagation();
        window.openEditEventModal(event);
    });
    
    return eventElement;
}

function saveEvent(formData) {
    db.refresh();
    const startDateTime = new Date(formData.startDate + 'T' + formData.startTime);
    const endDateTime = new Date(formData.endDate + 'T' + formData.endTime);
    
    if (endDateTime <= startDateTime) {
        alert('End date/time must be after start date/time');
        return false;
    }
    
    const conflictingEvents = db.events.filter(event => {
        if (event.id === formData.id) return false;
        
        const eventStart = new Date(event.startDate + 'T' + event.startTime);
        const eventEnd = new Date(event.endDate + 'T' + event.endTime);
        
        return (startDateTime < eventEnd && endDateTime > eventStart);
    });
    
    if (conflictingEvents.length > 0) {
        alert('This event conflicts with an existing event');
        return false;
    }
    
    if (formData.id) {
        db.updateEvent(formData.id, {
            title: formData.title,
            description: formData.description,
            startDate: formData.startDate,
            startTime: formData.startTime,
            endDate: formData.endDate,
            endTime: formData.endTime,
            color: formData.color
        });
    } else {
        db.addEvent({
            title: formData.title,
            description: formData.description,
            startDate: formData.startDate,
            startTime: formData.startTime,
            endDate: formData.endDate,
            endTime: formData.endTime,
            color: formData.color
        });
    }
    
    return true;
}

function deleteEvent(id) {
    db.refresh();
    return db.deleteEvent(id);
}

export { renderEvents, saveEvent, deleteEvent };