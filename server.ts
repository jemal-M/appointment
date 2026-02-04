import express from 'express';
import { connectDB } from './config/db.js';
import appointmentRouter from './routes/appointment.routes.js';
import userRouter from './routes/user.routes.js';
const app = express();
const PORT = process.env.PORT || 5000;
connectDB();

app.use(express.json());
app.use('/api/appointments', appointmentRouter);
app.use('/api/users', userRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});