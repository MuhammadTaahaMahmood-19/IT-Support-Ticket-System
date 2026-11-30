const Ticket = require('../models/ticket');

// READ: Display the public ticket directory
exports.getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find()
            .select('-email -reportedBy -description')
            .sort({ createdAt: -1 });

        res.render('tickets/index', {
            title: 'Support Tickets',
            tickets: tickets
        });

    } catch (error) {
        res.status(500).send('Error retrieving tickets');
    }
};

// Display the create ticket form
exports.showCreateForm = (req, res) => {
    res.render('tickets/create', {
        title: 'Create Ticket'
    });
};

// CREATE: Store a ticket belonging to the current user
exports.createTicket = async (req, res) => {
    try {
        const ticket = new Ticket({
            title: req.body.title,
            reportedBy: req.body.reportedBy,
            email: req.body.email,
            category: req.body.category,
            description: req.body.description,
            priority: req.body.priority,
            status: 'Open',
            owner: req.session.userId
        });

        await ticket.save();

        res.redirect('/tickets');

    } catch (error) {
        res.status(400).send('Error creating ticket');
    }
};

// Display the edit form only to the ticket owner
exports.showEditForm = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({
            _id: req.params.id,
            owner: req.session.userId
        });

        if (!ticket) {
            return res.status(404).send(
                'Ticket not found or access denied.'
            );
        }

        res.render('tickets/edit', {
            title: 'Edit Ticket',
            ticket: ticket
        });

    } catch (error) {
        res.status(400).send('Error retrieving ticket');
    }
};

// UPDATE: Modify only tickets owned by the current user
exports.updateTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.session.userId
            },
            {
                title: req.body.title,
                reportedBy: req.body.reportedBy,
                email: req.body.email,
                category: req.body.category,
                description: req.body.description,
                priority: req.body.priority,
                status: req.body.status
            },
            {
                runValidators: true
            }
        );

        if (!ticket) {
            return res.status(404).send(
                'Ticket not found or access denied.'
            );
        }

        res.redirect('/tickets');

    } catch (error) {
        res.status(400).send('Error updating ticket');
    }
};

// DELETE: Remove only tickets owned by the current user
exports.deleteTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findOneAndDelete({
            _id: req.params.id,
            owner: req.session.userId
        });

        if (!ticket) {
            return res.status(404).send(
                'Ticket not found or access denied.'
            );
        }

        res.redirect('/tickets');

    } catch (error) {
        res.status(400).send('Error deleting ticket');
    }
};