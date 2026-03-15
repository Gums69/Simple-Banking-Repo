const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// @route   POST api/banking/send-otp
// @desc    Generate and send OTP (Logged to console)
// @access  Private
router.post('/send-otp', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        user.otp = otp;
        user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 minutes
        await user.save();

        console.log(`[OTP SERVICE] OTP for ${user.email}: ${otp}`);

        res.json({ msg: 'OTP sent to registered mobile number' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/banking/deposit
// @desc    Deposit money
// @access  Private
router.post('/deposit', auth, async (req, res) => {
    const { amount } = req.body;

    try {
        const user = await User.findById(req.user.id);
        user.balance += parseFloat(amount);
        await user.save();

        const transaction = new Transaction({
            sender: user.id,
            receiver: user.id, // Self-transfer for deposit
            amount,
            type: 'deposit'
        });
        await transaction.save();

        res.json({ msg: 'Deposit successful', balance: user.balance });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/banking/withdraw
// @desc    Withdraw money
// @access  Private
router.post('/withdraw', auth, async (req, res) => {
    const { amount } = req.body;

    try {
        const user = await User.findById(req.user.id);

        if (user.balance < amount) {
            return res.status(400).json({ msg: 'Insufficient funds' });
        }

        user.balance -= parseFloat(amount);
        await user.save();

        const transaction = new Transaction({
            sender: user.id,
            receiver: user.id, // Self-transfer for withdraw
            amount,
            type: 'withdraw'
        });
        await transaction.save();

        res.json({ msg: 'Withdrawal successful', balance: user.balance });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/banking/transfer
// @desc    Transfer money to another account
// @access  Private
router.post('/transfer', auth, async (req, res) => {
    const { accountNumber, amount, otp } = req.body;

    try {
        const sender = await User.findById(req.user.id);
        const receiver = await User.findOne({ accountNumber });

        if (!otp) {
            return res.status(400).json({ msg: 'OTP is required' });
        }

        if (sender.otp !== otp || sender.otpExpires < Date.now()) {
            return res.status(400).json({ msg: 'Invalid or expired OTP' });
        }

        if (!receiver) {
            return res.status(404).json({ msg: 'Recipient not found' });
        }

        if (sender.balance < amount) {
            return res.status(400).json({ msg: 'Insufficient funds' });
        }

        if (sender.id === receiver.id) {
            return res.status(400).json({ msg: 'Cannot transfer to self' });
        }

        sender.balance -= parseFloat(amount);
        receiver.balance += parseFloat(amount);

        // Clear OTP after successful transfer
        sender.otp = undefined;
        sender.otpExpires = undefined;

        await sender.save();
        await receiver.save();

        const transaction = new Transaction({
            sender: sender.id,
            receiver: receiver.id,
            amount,
            type: 'transfer'
        });
        await transaction.save();

        res.json({ msg: 'Transfer successful', balance: sender.balance });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET api/banking/history
// @desc    Get transaction history
// @access  Private
router.get('/history', auth, async (req, res) => {
    try {
        const transactions = await Transaction.find({
            $or: [{ sender: req.user.id }, { receiver: req.user.id }]
        }).sort({ date: -1 }).populate('sender', 'name accountNumber').populate('receiver', 'name accountNumber');

        res.json(transactions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
