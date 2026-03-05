const mongoose = require("mongoose")
const Schema = mongoose.Schema
const ObjectId = Schema.ObjectId

const TodoSchema = new Schema({
    id: ObjectId,
    title: {
        type: String,
        required: true
    },
    status:  {
        type: String,
        required: true
    },
    userId: {
        type: ObjectId,
        required: true
    }
}, { timestamps: true })

const Todo = mongoose.model('Todo', TodoSchema)

module.exports = Todo