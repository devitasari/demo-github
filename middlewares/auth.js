const { verifyToken } = require('../helpers/token')
const { Todo } = require('../models')

const authentication = (req, res, next) => {
    try {
        const bearerToken = req.headers.authorization
        const token = bearerToken.split(' ')[1]
        const user = verifyToken(token)

        req.userId = user._id
        next()
    } catch (err) {
        next({ message: 'Login first'})
    }
}

const authorization = async (req, res, next) => {
    try {
        const todo = await Todo.findById(req.params.id)
        
        if (todo.userId == req.userId) {
            next()
        } else {
            next({ message: 'Unauthorized user'})
        }
    } catch (error) {
        next(err)
    }
}

module.exports = { authentication, authorization }
