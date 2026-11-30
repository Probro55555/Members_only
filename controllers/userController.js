const db = require("../db/queries");
const { body, validationResult } = require("express-validator");

const validate_new_user = [
  body("first_name")
    .trim()
    .notEmpty()
    .withMessage("First name is required")
    .isLength({ max: 50 }),
  body("last_name")
    .trim()
    .notEmpty()
    .withMessage("Last name is required")
    .isLength({ max: 50 }),
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username is required")
    .isLength({ max: 30 }),
  body("password")
    .trim()

    .notEmpty()
    .withMessage("Password is required")
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minUppercase: 0,
      minNumbers: 1,
      minSymbols: 1,
      maxLength: 60,
    })
    .withMessage(
      "Password should contain Uppercase letter, lowercase,number and symbol",
    ),

  body("confirm_password")
    .trim()
    .notEmpty()
    .withMessage("Confirm your Password")
    .custom((value, { req }) => {
      return value === req.body.password;
    })
    .withMessage("Passwords should match"),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("sign_up", {
        errors: errors.array(),
        prev: req.body,
      });
    }
    const { first_name, last_name, username, password } = req.body;
    await db.add_user(first_name, last_name, username, password);
    res.redirect("/");
  },
];

const validate_update_membership = [
  body("mem_password").trim(),
  async (req, res) => {
    const { mem_password } = req.body;
    if (mem_password == "12345") {
      await db.update_membership(req.user.user_id);
      res.redirect("/");
    } else {
      res.redirect("/");
    }
  },
];

async function getMessages(req,res) {
    const rows = await db.get_messages();
    res.render("index",{messages: rows,user: req.user});

}

module.exports = {
  add_user: validate_new_user,
  update_user_membership: validate_update_membership,
  getMessages
};
