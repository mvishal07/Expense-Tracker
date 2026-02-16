const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken'); 

const register = async (req, res) => {
    const { username, email, password } = req.body; 
    let user = await User.findOne({ email }); 
    if (user) return res.status(400).json({ msg: "User already exists" }); 

    const hashedPassword = await bcrypt.hash(password, 10);

    user = new User({ username, email, password: hashedPassword });
    await user.save();
    res.status(201).json({ msg: "User registered successfully" });
};

const login = async (req, res) => {
    const { email, password } = req.body; 
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
}; 

module.exports = { register, login };