import nodemailer from "nodemailer";

const sendEmail = async ({ to, subject, html }) => {
    try {
        const transport = nodemailer.createTransport({
            service: "gmail",
            auth: {
               user: process.env.EMAIL_USER,
               pass: process.env.EMAIL_PASS,
           },
        });
        await transport.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            html,
        });
        console.log("Email sent successfully");
    } catch (error) {
        console.log("Error sending email:", error);
        throw error;
    }
}

export default sendEmail