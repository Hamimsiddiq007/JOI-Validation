const express = require('express');
const userRouter = express.Router();
const { registerUser, userLogin } = require('../controllers/user.controller');
const { runValidation } = require('../validation');
const { schema } = require('../validation/schema');

// api register
userRouter.post("/register", runValidation(schema.registerSchema), registerUser);

// user login
userRouter.post("/login", runValidation(schema.loginSchema), userLogin);

module.exports = userRouter;

