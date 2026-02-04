import nodemailer from "nodemailer"
const transporter=nodemailer.createTransport({
    host:process.env.SMTP_HOST,
    port:process.env.SMTP_PORT as unknown as number,
    secure:false,
    auth:{
        user:process.env.SMTP_USER,
        pass:process.env.SMTP_PASS
    }
});
export const sendMail=async(to:string,subject:string,html:string)=>{
    try {
        await transporter.sendMail({
            from:process.env.SMTP_USER,
            to,
            subject,
            html
        });
    } catch (error) {
        throw error;
    }
}