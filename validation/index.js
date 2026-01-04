const { schema } = require("./schema");
exports.runValidation = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false,
      errors: {
        wrap: {
          label: "",
        },
      },
    });

    if (error) {
      const errorLIst = error.details.map((err) => err.message);
      return res.status(400).send({
        message: "Something went wrong",
        error: errorLIst,
      });
    }
    next();
  };
};
