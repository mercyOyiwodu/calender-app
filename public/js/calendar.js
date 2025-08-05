import { formatDate } from './utils.js';
import { renderEvents } from './events.js';

let currentDate = new Date();

function renderCalendar() {
    const viewType = document.getElementById('viewType').value;
    const calendarBody = document.getElementById('calendarBody');
    calendarBody.innerHTML = '';
    
    if (viewType === 'week') {
        renderWeekView();
    } else if (viewType === 'day') {
        renderDayView();
    } else {
        renderMonthView();
    }
    
    updateWeekDisplay();
    renderEvents();
}

function renderWeekView() {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    
    for (let hour = 0; hour < 24; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.style.gridColumn = '1';
            
            if (minute === 0) {
                const timeLabel = document.createElement('div');
                timeLabel.className = 'time-label';
                timeLabel.textContent = `${hour.toString().padStart(2, '0')}:00`;
                timeSlot.appendChild(timeLabel);
            }
            
            document.getElementById('calendarBody').appendChild(timeSlot);
            
            for (let day = 0; day < 7; day++) {
                const dayDate = new Date(startOfWeek);
                dayDate.setDate(startOfWeek.getDate() + day);
                
                const daySlot = document.createElement('div');
                daySlot.className = 'time-slot';
                daySlot.style.gridColumn = (day + 2).toString();
                daySlot.dataset.date = formatDate(dayDate);
                daySlot.dataset.time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                daySlot.addEventListener('click', () => handleTimeSlotClick(dayDate, hour, minute));
                
                document.getElementById('calendarBody').appendChild(daySlot);
            }
        }
    }
}

function renderDayView() {
    for (let hour = 0; hour < 24; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.style.gridColumn = '1';
            
            if (minute === 0) {
                const timeLabel = document.createElement('div');
                timeLabel.className = 'time-label';
                timeLabel.textContent = `${hour.toString().padStart(2, '0')}:00`;
                timeSlot.appendChild(timeLabel);
            }
            
            document.getElementById('calendarBody').appendChild(timeSlot);
            
            const daySlot = document.createElement('div');
            daySlot.className = 'time-slot';
            daySlot.style.gridColumn = '2';
            daySlot.dataset.date = formatDate(currentDate);
            daySlot.dataset.time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
            daySlot.addEventListener('click', () => handleTimeSlotClick(currentDate, hour, minute));
            
            document.getElementById('calendarBody').appendChild(daySlot);
        }
    }
    
    document.querySelectorAll('.day-header').forEach((header, index) => {
        if (index !== currentDate.getDay()) {
            header.style.display = 'none';
        } else {
            header.style.display = 'block';
            header.textContent = formatDate(currentDate, { weekday: 'long', month: 'long', day: 'numeric' });
        }
    });
}

function renderMonthView() {
    document.getElementById('calendarBody').innerHTML = 
        '<div style="grid-column: 1 / -1; padding: 20px; text-align: center;">Month view would show a grid of days with event indicators</div>';
    
    document.querySelectorAll('.day-header').forEach(header => {
        header.style.display = 'block';
    });
}

function updateWeekDisplay() {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    document.getElementById('currentWeek').textContent = 
        `${formatDate(startOfWeek, { month: 'long', day: 'numeric' })} - ${formatDate(endOfWeek, { month: 'long', day: 'numeric', year: 'numeric' })}`;
}

function handleTimeSlotClick(date, hour, minute) {
    const startDate = formatDate(date);
    const endDate = formatDate(date);
    const startTime = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    const endTime = `${(hour + 1).toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    
    window.openNewEventModal(startDate, endDate, startTime, endTime);
}

export { currentDate, renderCalendar };