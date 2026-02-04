import { Schema,model } from "mongoose";
const appointmentSchema=new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    provider:{
        type:Schema.Types.ObjectId,
        ref:'Provider',
        required:true
    },
    date:{
        type:Date,
        required:true
    },
    time:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['scheduled','completed','canceled'],
        default:'scheduled'
    }

});
export const Appointment=model('Appointment',appointmentSchema);