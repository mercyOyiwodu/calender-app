# 📅 Modern Calendar App

A beautiful, responsive calendar application with modern UI design and full mobile support. Built with vanilla JavaScript, featuring glass morphism design, color-coded events, and intuitive touch interactions.

## ✨ Features

### 🎨 **Modern Design**
- Glass morphism UI with backdrop blur effects
- Gradient backgrounds and smooth animations
- Professional color scheme with CSS custom properties
- Responsive design that works on all devices

### 📱 **Mobile-First Responsive Design**
- **Touch-friendly interactions** with 44px minimum touch targets
- **Swipe gestures** for week navigation (swipe left/right)
- **Mobile navigation bar** with floating action buttons
- **Progressive layout**: 7-day → 5-day → 3-day → 1-day views
- **Haptic feedback** on supported devices
- **Optimized forms** with proper input sizing for mobile

### 🗓️ **Calendar Functionality**
- **Multiple view modes**: Week, Day, and Month views
- **Event management**: Create, edit, and delete events
- **Color-coded events** with 6 predefined colors
- **Time-based scheduling** with start and end times
- **Local storage** for persistent data
- **Real-time clock** display

### 🎯 **User Experience**
- **Intuitive navigation** with prev/next week buttons
- **Quick "Today" button** to jump to current date
- **Modal-based event creation** with form validation
- **Hover effects** and smooth transitions
- **Touch feedback** animations on mobile

## 🚀 Getting Started

### Prerequisites
- Node.js (for running the development server)
- Modern web browser with ES6+ support

### Installation

1. **Clone or download** the project files
2. **Navigate** to the project directory:
   ```bash
   cd calendar-app
   ```
3. **Start the server**:
   ```bash
   node serve.js
   ```
4. **Open your browser** and go to `http://localhost:8080`

## 📱 Mobile Usage

### Touch Gestures
- **Swipe left**: Navigate to next week
- **Swipe right**: Navigate to previous week
- **Tap events**: Edit or view event details
- **Long press**: Quick haptic feedback (on supported devices)

### Mobile Navigation
On screens smaller than 768px, a floating navigation bar appears at the bottom with:
- Previous week button
- Today button
- Next week button
- New event button

## 🎨 Color Coding

Events can be assigned one of six colors:
- **Blue** (#4e73df) - Default
- **Green** (#1cc88a) - Success/Completed
- **Cyan** (#36b9cc) - Information
- **Yellow** (#f6c23e) - Warning/Important
- **Red** (#e74a3b) - Urgent/Deadline
- **Gray** (#858796) - Low priority

## 📁 Project Structure

```
calendar-app/
├── public/
│   ├── css/
│   │   └── styles.css          # Main stylesheet with responsive design
│   ├── js/
│   │   ├── app.js              # Main application logic
│   │   ├── calendar.js         # Calendar rendering and navigation
│   │   ├── events.js           # Event management and storage
│   │   ├── modal.js            # Modal functionality
│   │   ├── mobile.js           # Mobile-specific features
│   │   └── utils.js            # Utility functions
│   └── index.html              # Main HTML file
├── serve.js                    # Development server
├── package.json                # Project dependencies
└── README.md                   # This file
```

## 🔧 Technical Details

### Technologies Used
- **HTML5** with semantic markup
- **CSS3** with custom properties, flexbox, and grid
- **Vanilla JavaScript** (ES6+ modules)
- **Font Awesome** for icons
- **Local Storage API** for data persistence

### Browser Support
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

### Responsive Breakpoints
- **992px**: Tablet landscape (5-day view)
- **768px**: Tablet portrait (3-day view, mobile features activate)
- **576px**: Mobile landscape (1-day view)
- **480px**: Mobile portrait (optimized touch targets)

## 🎯 Features in Detail

### Event Management
- **Create events**: Click "New Event" or tap on time slots
- **Edit events**: Click on existing events
- **Delete events**: Use the delete button in event modal
- **Color coding**: Choose from 6 predefined colors
- **Time validation**: Automatic end time adjustment

### Mobile Optimizations
- **Touch targets**: Minimum 44px for accessibility
- **Gesture support**: Swipe navigation between weeks
- **Visual feedback**: Scale animations on touch
- **Form optimization**: 16px font size prevents iOS zoom
- **Modal improvements**: Full-screen on mobile devices

## 🔮 Future Enhancements

- [ ] Recurring events support
- [ ] Event notifications/reminders
- [ ] Calendar import/export (iCal)
- [ ] Dark theme toggle
- [ ] Drag-and-drop event editing
- [ ] Multi-user support with authentication
- [ ] Progressive Web App (PWA) capabilities

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Enjoy your modern calendar experience!** 🎉