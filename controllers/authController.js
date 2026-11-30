const User = require('../models/user');
const bcrypt = require('bcryptjs');

// Display the registration page
exports.showRegister = (req, res) => {
    res.render('auth/register', {
        title: 'Register',
        message: ''
    });
};

// Register a new user
exports.register = async (req, res) => {
    try {
        const { username, displayName, email, password } = req.body;

        // Validate password length
        if (typeof password !== 'string' ||
            password.length < 8 ||
            Buffer.byteLength(password, 'utf8') > 72) {

            return res.status(400).render('auth/register', {
                title: 'Register',
                message: 'Password must contain at least 8 characters and not exceed 72 bytes.'
            });
        }

        // Check whether the account already exists
        const existingUser = await User.findOne({
            $or: [
                { username: String(username).trim().toLowerCase() },
                { email: String(email).trim().toLowerCase() }
            ]
        });

        if (existingUser) {
            return res.status(400).render('auth/register', {
                title: 'Register',
                message: 'Username or email already exists.'
            });
        }

        // Hash the password before storing it
        const hashedPassword = await bcrypt.hash(password, 12);

        const user = new User({
            username,
            displayName,
            email,
            password: hashedPassword
        });

        await user.save();

        res.redirect('/login');

    } catch (error) {

        res.status(400).render('auth/register', {
            title: 'Register',
            message: 'Unable to register account. Check your information.'
        });
    }
};

// Display the login page
exports.showLogin = (req, res) => {
    res.render('auth/login', {
        title: 'Login',
        message: ''
    });
};

// Authenticate an existing user
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (typeof username !== 'string' ||
            typeof password !== 'string' ||
            Buffer.byteLength(password, 'utf8') > 72) {

            return res.status(400).render('auth/login', {
                title: 'Login',
                message: 'Invalid username or password.'
            });
        }

        const user = await User.findOne({
            username: username.trim().toLowerCase()
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {

            return res.status(401).render('auth/login', {
                title: 'Login',
                message: 'Invalid username or password.'
            });
        }

        // Generate a new session after successful authentication
        req.session.regenerate(error => {
            if (error) {
                return res.status(500).send('Unable to create session.');
            }

            req.session.userId = user._id.toString();
            req.session.username = user.username;
            req.session.displayName = user.displayName;

            req.session.save(error => {
                if (error) {
                    return res.status(500).send('Unable to save session.');
                }

                res.redirect('/tickets');
            });
        });

    } catch (error) {
        res.status(500).render('auth/login', {
            title: 'Login',
            message: 'Unable to log in.'
        });
    }
};

// End the current user session
exports.logout = (req, res) => {
    req.session.destroy(error => {
        if (error) {
            return res.status(500).send('Unable to log out.');
        }

        res.clearCookie('connect.sid');
        res.redirect('/');
    });
};