const joi = require("joi");

exports.schema = {
    registerSchema: joi.object({
    name: joi.string().min(3).required(),
    email: joi.string().email().required(),
    password: joi.string().min(5).required(),
    confirmPassword: joi.ref("password"),
    age: joi.number().required(),
    dob: joi.date().required(),
    language: joi.array().items(joi.string()).optional(),
  }),
    loginSchema: joi.object({
        email: joi.string().email().required(),
        password: joi.string().min(5).required(),
    })
}