const mongoose = require('mongoose')

const errorHandler = (err, req, res, next) => {
    console.log(err)
    let status = 500 
    let message = err

    if (err instanceof mongoose.Error.ValidationError) {
        status = 400

        let tempErr = []

        for (let key in err.errors) {
            tempErr.push(err.errors[key].message)
        }

        message = tempErr
    }

    res.status(status).json(message)
}

module.exports = errorHandler