import transport from "../config/mailer.js"

export const sendVerificationEmail = async (to: string, otp: string, first_name: string) => {
    await transport.sendMail({
        to: to,
        subject: "Email Verification",
        html: `<p>Dear ${first_name },</p>

Thank you for registering with us.
To complete your registration and verify your email address, please use the One-Time Password (OTP) provided below:
<br>
<h2>${otp }</h2>
<br>

This OTP is valid for 5 minutes and can only be used once. For security purposes, please do not share this code with anyone.
If you did not initiate this registration, please disregard this email.
<br><br>
Kind regards,<br>
Knowra Support Team</p>`
})
}

export const sendPasswordEmail = async (to: string, otp: string, first_name: string) => {
    await transport.sendMail({
        to: to,
        subject: "Password Reset Request",
        html: `<p>Dear ${first_name },</p>

<br>
To complete your password reset , please use the One-Time Password (OTP) provided below:
<br>
<h2>${otp }</h2>
<br>

This OTP is valid for 5 minutes and can only be used once. For security purposes, please do not share this code with anyone.
If you did not initiate this reset, please disregard this email.
<br><br>

Kind regards,<br>
Knowra Support Team</p>`
    })
}