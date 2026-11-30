const mongoose = require('mongoose');

// Define support ticket structure and validation
const ticketSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 120
    },

    reportedBy: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },

    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        maxlength: 254,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },

    category: {
        type: String,
        required: true,
        enum: [
            'Networking',
            'Hardware',
            'Software',
            'Cybersecurity',
            'Account Access',
            'Other'
        ]
    },

    description: {
        type: String,
        required: true,
        trim: true,
        maxlength: 2000
    },

    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Critical'],
        default: 'Medium',
        required: true
    },

    status: {
        type: String,
        enum: ['Open', 'In Progress', 'Resolved'],
        default: 'Open',
        required: true
    },

    // Associate the ticket with its creator
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Export the ticket model
module.exports = mongoose.model('Ticket', ticketSchema);