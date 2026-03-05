const { Todo } = require('../models')
const { comparePassword } = require('../helpers/password')
const { generateToken, verifyToken } = require('../helpers/token')
const { authentication, authorization } = require('../middlewares/auth')
const { findById } = require('../models/todo')

const TodoController = {
    find: (req, res) => {
        Todo.find({})
        .then(todos => {
            res.json(todos)
        })
        .catch(err => {
            res.send(err)
        })
    },
    findById: (req, res, next) => {
        Todo.findById(req.params.id)
        .then(todo => {
            res.json(todo)
        })
        .catch(err => {
            next(err)
        })
    },
    create: (req, res, next) => {
        const { title, status } = req.body || {}
        // const bearerToken = req.headers.authorization
        // const token = bearerToken.split(' ')[1]
        // const user = verifyToken(token)

        Todo.create({ title, status, userId: req.userId })
        .then(todo => {
            res.json(todo)
        })
        .catch(err => {
            next(err)
        })
    },
    update: (req, res) => {
        const { title, status } = req.body

        Todo.findByIdAndUpdate(req.params.id, { title, status }, {new: true})
        .then(todo => {
            res.json(todo)
        })
        .catch(err => {
            res.send(err)
        })
    },
    delete: (req, res) => {
        Todo.findByIdAndDelete(req.params.id)
        .then(todo => {
            res.json({ message: `todo with id ${req.params.id} has been deleted`})
        })
        .catch(err => {
            res.send(err)
        })
    }
}

module.exports = TodoController