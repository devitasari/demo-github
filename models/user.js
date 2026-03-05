const mongoose = require("mongoose")
const Schema = mongoose.Schema
const ObjectId = Schema.ObjectId
const { hashPassword } = require('../helpers/password')

const UserSchema = new Schema({
    id: ObjectId,
    email: {
        type: String,
        required: true
    },
    password: String,
    googleId: String
}, { timestamps: true })

UserSchema.pre('save', async function() {
  if (!this.password) return 
  if (!this.isModified('password')) return 

  this.password = await hashPassword(this.password)
})

const User = mongoose.model('User', UserSchema)

module.exports = User