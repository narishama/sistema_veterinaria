import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
    
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
    }
})
/*transporter.verify((error, success) => {
    if (error) {
        console.log("ERROR DE CORREO:", error.message);
    } else {
        console.log("Servidor de correo listo para enviar mensajes");
    }
});*/

export default transporter