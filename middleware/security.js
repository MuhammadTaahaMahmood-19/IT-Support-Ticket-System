const { rateLimit } = require('express-rate-limit');

// Limit repeated authentication requests
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: 'Too many attempts. Please try again later.'
});

// Reject cross-origin requests that modify application data
const verifyOrigin = (req, res, next) => {

    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
        return next();
    }

    const allowedOrigin = process.env.APP_ORIGIN ||
        `http://localhost:${process.env.PORT || 3000}`;

    try {
        const source = req.get('origin') || req.get('referer');

        if (!source || new URL(source).origin !== allowedOrigin) {
            return res.status(403).send('Request origin not allowed.');
        }

        next();

    } catch (error) {
        res.status(403).send('Invalid request origin.');
    }
};

module.exports = {
    authLimiter,
    verifyOrigin
};