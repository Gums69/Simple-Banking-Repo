const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/banking_system');
        console.log('MongoDB Connected');

        const adminCredentials = {
            name: "G U M S Srinivas",
            email: "sai722909@gmail.com",
            phoneNumber: "9347188359",
            password: "Gums@2330",
            role: "admin"
        };

        let user = await User.findOne({ email: adminCredentials.email });

        if (user) {
            console.log('Admin user already exists. Updating credentials...');
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(adminCredentials.password, salt);
            user.name = adminCredentials.name;
            user.phoneNumber = adminCredentials.phoneNumber;
            user.role = "admin";
            await user.save();
            console.log('Admin user updated successfully');
        } else {
            user = new User(adminCredentials);
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(adminCredentials.password, salt);
            await user.save();
            console.log('Admin user created successfully');
        }

        mongoose.connection.close();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedAdmin();
