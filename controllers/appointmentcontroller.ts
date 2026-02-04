import { Appointment } from "../models/appointment.model.js";

export const createAppointment = async (req:any, res:any) => {
    try {
        const { user, provider, date, time } = req.body;
        const appointment = new Appointment({ user, provider, date, time });
        await appointment.save();
        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const getAppointments = async (req:any, res:any) => {
    try {
        const appointments = await Appointment.find().populate('user').populate('provider');
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
export const bookAppointment = async (req:any, res:any) => {
    try {
        const { providerId, date, time } = req.body;
        const userId = (req as any).userId;
        const appointment = new Appointment({ user: userId, provider: providerId, date, time });
        await appointment.save();
        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};