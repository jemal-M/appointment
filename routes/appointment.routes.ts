import { Router } from "express";
import { bookAppointment } from "../controllers/appointmentcontroller.js";
const appointmentRouter=Router();
appointmentRouter.post('/book',bookAppointment);
export default appointmentRouter;