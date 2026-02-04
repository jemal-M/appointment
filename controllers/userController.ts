import { User } from "../models/user.model.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { sendMail } from "../utils/sendMail.js";

export const createUser = async (req:any, res:any) => {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashedPassword });
        await user.save();
        res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
export const loginUser = async (req:any, res:any) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
        res.status(200).json({ token });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const getUserProfile = async (req:any, res:any) => {
    try {
        const userId = (req as any).userId;
        const user = await User.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const forgetPassword= async (req:any, res:any) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        // Here you would generate a reset token and send an email
        const resetToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: '5m' });
        const sendUrl=`${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
     const message=`<h1>Password Reset</h1>
     <p>Click the link below to reset your password:</p>
     <a href=${sendUrl} clicktracking=off>${sendUrl}</a>
     `;
     await sendMail(user.email,'Password Reset',message);

        // await sendMail(user.email,'Password Reset',message);
        res.status(200).json({ message: 'Password reset link sent to email', resetToken });
     
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const resetPassword= async (req:any, res:any) => {
    try {
        const { token, newPassword } = req.body;
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string };
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();
        res.status(200).json({ message: 'Password reset successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};