// Sample message data (in a real app, this would come from a database)
const sampleMessages = [
    {
        id: 1,
        name: "John Smith",
        email: "john.smith@email.com",
        subject: "Web Development Opportunity",
        message: "Hi Zane, I came across your portfolio and I'm impressed with your work. We have a junior developer position that might be a good fit. Would you be interested in discussing this further?",
        timestamp: "2024-01-15T10:30:00Z",
        status: "new",
        phone: "+1 (555) 123-4567"
    },
    {
        id: 2,
        name: "Sarah Johnson",
        email: "sarah.j@company.com",
        subject: "Freelance Project Inquiry",
        message: "Hello! I'm looking for a developer to help with a small e-commerce project. Your portfolio shows you have experience with React and Node.js, which is exactly what we need. What are your rates?",
        timestamp: "2024-01-14T15:45:00Z",
        status: "replied",
        phone: "+1 (555) 987-6543"
    },
    {
        id: 3,
        name: "Mike Chen",
        email: "mike.chen@startup.io",
        subject: "Partnership Opportunity",
        message: "Hi Zane, I'm the founder of a tech startup and I'd love to discuss a potential partnership. Your background in web development aligns perfectly with our needs. Let's schedule a call!",
        timestamp: "2024-01-13T09:15:00Z",
        status: "read",
        phone: "+1 (555) 456-7890"
    },
    {
        id: 4,
        name: "Emily Davis",
        email: "emily.davis@designstudio.com",
        subject: "Collaboration Interest",
        message: "Your portfolio caught my attention! I'm a UI/UX designer looking to collaborate with developers on client projects. Would you be interested in working together?",
        timestamp: "2024-01-12T14:20:00Z",
        status: "new",
        phone: "+1 (555) 321-0987"
    },
    {
        id: 5,
        name: "David Wilson",
        email: "david.wilson@techcorp.com",
        subject: "Internship Program",
        message: "We have an internship program for aspiring developers. Your portfolio shows great potential. Would you like to learn more about our program?",
        timestamp: "2024-01-11T11:30:00Z",
        status: "read",
        phone: "+1 (555) 654-3210"
    }
];

// Initialize the admin dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadMessages();
    updateStatistics();
    loadRecentActivity();
});

// Load and display messages
function loadMessages() {
    const messagesList = document.getElementById('messagesList');
    messagesList.innerHTML = '';

    sampleMessages.forEach(message => {
        const messageElement = createMessageElement(message);
        messagesList.appendChild(messageElement);
    });
}

// Create a message element
function createMessageElement(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-item ${message.status === 'new' ? 'unread' : ''}`;
    messageDiv.onclick = () => openMessageModal(message);

    const timeAgo = getTimeAgo(message.timestamp);
    const statusClass = message.status;

    messageDiv.innerHTML = `
        <div class="message-info">
            <h4>${message.name}</h4>
            <p><strong>Subject:</strong> ${message.subject}</p>
            <p>${truncateText(message.message, 100)}</p>
        </div>
        <div class="message-meta">
            <span class="message-time">${timeAgo}</span>
            <span class="message-status ${statusClass}">${message.status.toUpperCase()}</span>
        </div>
    `;

    return messageDiv;
}

// Open message modal
function openMessageModal(message) {
    const modal = document.getElementById('messageModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="message-details">
            <div class="detail-row">
                <strong>Name:</strong> ${message.name}
            </div>
            <div class="detail-row">
                <strong>Email:</strong> <a href="mailto:${message.email}">${message.email}</a>
            </div>
            <div class="detail-row">
                <strong>Phone:</strong> <a href="tel:${message.phone}">${message.phone}</a>
            </div>
            <div class="detail-row">
                <strong>Subject:</strong> ${message.subject}
            </div>
            <div class="detail-row">
                <strong>Received:</strong> ${formatDate(message.timestamp)}
            </div>
            <div class="detail-row">
                <strong>Status:</strong> <span class="message-status ${message.status}">${message.status.toUpperCase()}</span>
            </div>
            <div class="detail-row">
                <strong>Message:</strong>
                <div class="message-content">${message.message}</div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    
    // Mark as read if it's new
    if (message.status === 'new') {
        message.status = 'read';
        loadMessages(); // Refresh the list
    }
}

// Close message modal
function closeModal() {
    const modal = document.getElementById('messageModal');
    modal.style.display = 'none';
}

// Reply to message
function replyToMessage() {
    alert('Reply functionality would open your email client with the sender\'s email address.');
}

// Filter messages
function filterMessages() {
    const statusFilter = document.getElementById('statusFilter').value;
    const messages = document.querySelectorAll('.message-item');
    
    messages.forEach(message => {
        const status = message.querySelector('.message-status').textContent.toLowerCase();
        if (statusFilter === 'all' || status === statusFilter) {
            message.style.display = 'flex';
        } else {
            message.style.display = 'none';
        }
    });
}

// Search messages
function searchMessages() {
    const searchTerm = document.getElementById('searchMessages').value.toLowerCase();
    const messages = document.querySelectorAll('.message-item');
    
    messages.forEach(message => {
        const messageText = message.textContent.toLowerCase();
        if (messageText.includes(searchTerm)) {
            message.style.display = 'flex';
        } else {
            message.style.display = 'none';
        }
    });
}

// Refresh messages
function refreshMessages() {
    loadMessages();
    showNotification('Messages refreshed successfully!', 'success');
}

// Export messages
function exportMessages() {
    const csvContent = generateCSV(sampleMessages);
    downloadCSV(csvContent, 'contact-messages.csv');
    showNotification('Messages exported successfully!', 'success');
}

// Generate CSV content
function generateCSV(messages) {
    const headers = ['Name', 'Email', 'Phone', 'Subject', 'Message', 'Status', 'Timestamp'];
    const csvRows = [headers.join(',')];
    
    messages.forEach(message => {
        const row = [
            `"${message.name}"`,
            `"${message.email}"`,
            `"${message.phone}"`,
            `"${message.subject}"`,
            `"${message.message.replace(/"/g, '""')}"`,
            `"${message.status}"`,
            `"${message.timestamp}"`
        ];
        csvRows.push(row.join(','));
    });
    
    return csvRows.join('\n');
}

// Download CSV file
function downloadCSV(csvContent, filename) {
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
}

// Update statistics (simulate real-time updates)
function updateStatistics() {
    // In a real app, this would fetch data from an API
    // For now, we'll just animate the numbers
    animateNumbers();
}

// Animate number counting
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent.replace(/,/g, ''));
        animateNumber(stat, 0, target, 2000);
    });
}

function animateNumber(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// Load recent activity
function loadRecentActivity() {
    // This would typically load from a database
    // For now, we're using static data in the HTML
}

// Utility functions
function getTimeAgo(timestamp) {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInSeconds = Math.floor((now - messageTime) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
}

function formatDate(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString();
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('messageModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .message-details {
        line-height: 1.8;
    }
    
    .detail-row {
        margin-bottom: 1rem;
        padding-bottom: 0.5rem;
        border-bottom: 1px solid #f3f4f6;
    }
    
    .detail-row:last-child {
        border-bottom: none;
    }
    
    .message-content {
        background: #f9fafb;
        padding: 1rem;
        border-radius: 8px;
        margin-top: 0.5rem;
        white-space: pre-wrap;
    }
`;
document.head.appendChild(style);
