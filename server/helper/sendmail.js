const sendMail=async(user, resetUrl)=>{
    await transporter.sendMail({
        from: 'no-reply@example.com',
        to: user.email,
        subject: 'Reset password link',
        text: `Hi ${user.name},

      You have requested to reset your password. Click on the following link to reset your password:

      ${resetUrl}

      If you did not request to reset your password, please ignore this email.

      Regards,
      The team at Example.com
    `,
    });

}
module.exports = { sendMail }