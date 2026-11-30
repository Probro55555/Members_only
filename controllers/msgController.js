const db = require("../db/queries");
const { body, validationResult } = require("express-validator");

const validate_message = [

    body("heading")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({max: 50}),

    body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required")
    .isLength({max: 300}),

    async (req,res) => {
        const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("createmsg", {
        errors: errors.array(),
        prev: req.body,
      });
    }
    const {heading,description} = req.body;
    await db.create_message(req.user.user_id,heading,description);
    res.redirect("/");
    },

];

async function delete_message(req,res) {
  const {message_id} = req.params;
  await db.delete_message(message_id);
  res.redirect("/");
}



module.exports = {
    create_message: validate_message,
    delete_message
    
}