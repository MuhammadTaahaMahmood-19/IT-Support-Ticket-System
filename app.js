const express = require('express');
const path = require('path');
const session = require('express-session');
const mongoStoreModule = require('connect-mongo');
const helmet = require('helmet');

const MongoStore = mongoStoreModule.default || mongoStoreModule;

// Load environment variables
require('dotenv').config();

// Import database configuration
const connectDB = require('./config/database');

// Import security middleware
const { verifyOrigin } = require('./middleware/security');

// Import application routes
const indexRoutes = require('./routes/index');
const ticketRoutes = require('./routes/tickets');
const authRoutes = require('./routes/auth');

// Initialize Express application
const app = express();
const PORT = process.env.PORT || 3000;

// Verify required environment variables
if (!process.env.SESSION_SECRET) {
    console.error('SESSION_SECRET is missing');
    process.exit(1);
}

if (process.env.NODE_ENV === 'production' &&
    !process.env.APP_ORIGIN) {
    console.error('APP_ORIGIN is missing');
    process.exit(1);
}

// Trust Render's reverse proxy in production
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// Configure security headers
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            scriptSrc: ["'self'", "https://cdn.jsdelivr.net"],
            styleSrc: [
                "'self'",
                "'unsafe-inline'",
                "https://cdn.jsdelivr.net"
            ],
            imgSrc: ["'self'", "data:"],
            upgradeInsecureRequests:
                process.env.NODE_ENV === 'production' ? [] : null
        }
    }
}));

// Configure EJS templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Configure request middleware
app.use(express.urlencoded({
    extended: true,
    limit: '50kb'
}));

app.use(express.json({
    limit: '50kb'
}));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Protect state-changing requests
app.use(verifyOrigin);

// Configure user sessions
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI
    }),

    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Make logged-in user information available to EJS
app.use((req, res, next) => {
    res.locals.currentUser = req.session.userId ? {
        id: req.session.userId,
        username: req.session.username,
        displayName: req.session.displayName
    } : null;

    next();
});

// Configure application routes
app.use('/', indexRoutes);
app.use('/', authRoutes);
app.use('/tickets', ticketRoutes);

// Handle unknown pages
app.use((req, res) => {
    res.status(404).send('Page not found.');
});

// Handle unexpected application errors
app.use((error, req, res, next) => {
    console.error('Application error:', error.name);

    res.status(500).send(
        'An unexpected application error occurred.'
    );
});

// Connect to MongoDB before starting the server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});