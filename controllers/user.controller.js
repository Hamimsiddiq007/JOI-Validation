const registerUser = (req, res) => {
  try {
    const user = {
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      age: req.body.age,
      dob: req.body.dob,
      language: req.body.language,
    };
    return res.status(201).send({
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).send({
      message: error.message,
    });
  }
};

const userLogin = (req, res) => {
  try {
    return res.status(200).send({
      message: "User logged in successfully",
    });
  } catch (error) {
    return res.status(500).send({
      message: error.message,
    });
  }
};

module.exports = {
  registerUser,
  userLogin,
};
