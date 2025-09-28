import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 465,
  secure: true,
  requireTLS: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})


transporter.verify(function (error, success) {
  if (error) {
    console.log('❌ Ошибка соединения с SMTP: ', error)
  } else {
    console.log('✅ SMTP сервер готов принимать сообщения')
  }
})

class EmailService {
  
  async sendEmail(mailOptions) {
    try {
      const result = await transporter.sendMail(mailOptions)
      console.log('✅ Письмо отправлено: ', result.messageId)
      return result
    } catch (error) {
      console.log('❌ Ошибка отправки: ', error)
      throw error
    }
  }

  
  async sendNotesEmail(toEmail, notes) {
    const notesText = notes.map((note, index) => 
      `${index + 1}. ${note.text}\n   Created: ${new Date(note.createdAt).toLocaleString()}\n`
    ).join('\n')

    const notesHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Your Notes (${notes.length})</h2>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px;">
          ${notes.map((note, index) => `
            <div style="margin-bottom: 15px; padding: 10px; background: white; border-radius: 5px;">
              <strong>${index + 1}.</strong> ${note.text}<br>
              <small style="color: #666;">Created: ${new Date(note.createdAt).toLocaleString()}</small>
            </div>
          `).join('')}
        </div>
        <p style="margin-top: 20px; color: #666;">
          Total notes: <strong>${notes.length}</strong><br>
          Sent from Notes App
        </p>
      </div>
    `

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: toEmail,
      subject: `Your Notes (${notes.length} notes)`,
      text: `Here are your notes:\n\n${notesText}\n\nTotal notes: ${notes.length}\nSent from Notes App`,
      html: notesHtml
    }

    return await this.sendEmail(mailOptions)
  }

 
  async verifyConnection() {
    try {
      await transporter.verify()
      console.log('✅ Email server connection verified')
      return true
    } catch (error) {
      console.error('❌ Email connection failed:', error)
      return false
    }
  }
}

export default new EmailService()