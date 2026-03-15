const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/banking_system')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

async function listUsers() {
    try {
        const users = await User.find({});
        console.log('--- Registered Users ---');
        users.forEach(u => {
            console.log(`Name: ${u.name}, Email: ${u.email}, Balance: ${u.balance}`);
        });
        console.log('------------------------');
        mongoose.disconnect();
    } catch (err) {
        console.error(err);
    }
}

listUsers();
