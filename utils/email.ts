import transport from "../config/mailer.js"

export const sendVerificationEmail = async (to :string, otp :string, first_name :string) => {
    await transport.sendMail({
        to : to,
        subject : "Email Verification",
        html : `<p>Dear ${ first_name },</p>

Thank you for registering with us.

To complete your registration and verify your email address, please use the One-Time Password (OTP) provided below:
<br><br><br>
<h2>${ otp }</h2>
<br><br><br>

This OTP is valid for 5 minutes and can only be used once. For security purposes, please do not share this code with anyone.

If you did not initiate this registration, please disregard this email.

Kind regards,
School Support Team</p>`
    })
}