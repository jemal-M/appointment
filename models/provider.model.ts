import {Schema,model} from "mongoose";
const providerSchema=new Schema({
    name:{
        type:String,
        required:true
    },
    spaciality:{
        type:String,
        required:true
    }
});
export const Provider=model('Provider',providerSchema);