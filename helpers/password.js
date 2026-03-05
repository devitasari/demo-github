const bcrypt = require('bcrypt')
const salt = bcrypt.genSaltSync(10)

const hashPassword = (password) => {
    return bcrypt.hashSync(password, salt)
}

const comparePassword = (password, hashedPw) => {
    return bcrypt.compareSync(password, hashedPw)
}

module.exports = { hashPassword, comparePassword }
