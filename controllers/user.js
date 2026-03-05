const { User } = require('../models')
const { comparePassword } = require('../helpers/password')
const { generateToken } = require('../helpers/token')
const passport = require('passport')

const UserController = {
    register: (req, res, next) => {
                const { email, password } = req.body || {}

                    User.create({ email, password })
                    .then(user => {
                        res.json(user)
                    })
                    .catch(err => {
                        next(err)
                    })
    },
    login: (req, res, next) => {
            const { email, password } = req.body || {}

            User.findOne({ email })
            .then(user => {
                if (user) {
                    const isSame = comparePassword(password, user.password)

                    if (isSame) {
                        const userObject = user.toObject()
                        const token = generateToken(userObject)
                        delete userObject.password

                        res.json({ ...userObject, token})

                    } else {
                        next({ message: 'Invalid email or password', status: 401})
                    }

                } else {
                    next({ message: 'Invalid email or password', status: 401})
                }
            })
            .catch(err => {
                next(err)
            })
    },
    loginGoogle:   (req, res, next) => {
        const userObject = req.user.toObject()
        const token = generateToken(userObject)
        delete userObject.password

        res.json({ ...userObject, token})
  }
}

module.exports = UserController





