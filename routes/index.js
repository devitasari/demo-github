const express = require('express')
const router = express.Router()
const { TodoController, UserController } = require('../controllers')
const { authentication, authorization } = require('../middlewares/auth')
const passport = require('passport')

router.post('/register', UserController.register)
router.post('/login', UserController.login)
router.get('/auth/google/callback', passport.authenticate('google', { session: false }), UserController.loginGoogle)
router.get('/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: false
  })
)

// router.use(authentication)

router.get('/todos', authorization, TodoController.find)
router.get('/todos/:id', TodoController.findById)
router.post('/todos', TodoController.create)
router.put('/todos/:id', authorization, TodoController.update)
router.delete('/todos/:id', authorization, TodoController.delete)

const { sendEmail } = require('../helpers/mailer')

router.get('/test-email', async (req, res, next) => {
  try {
    await sendEmail({
      to: 'emaildevitasari@gmail.com',
      subject: 'Test Email 🚀',
      html: '<h1>Hello from Nodemailer</h1>'
    })

    res.json({ message: 'Email sent successfully' })
  } catch (err) {
    next(err)
  }
})

module.exports = router