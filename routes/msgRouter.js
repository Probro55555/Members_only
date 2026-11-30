const { Router } = require("express");
const passport = require("passport");
const msgController = require("../controllers/msgController");
const LocalStrategy = require("passport-local").Strategy;
const msgRouter = Router();
require("../config/passport");
function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/");
}

function ensureAdmin(req,res,next) {
  if (req.isAuthenticated()) {
    if (req.user.is_admin) {
      return next();
    }
  }
  res.redirect("/");
}

msgRouter.get("/createmsg", ensureAuthenticated, (req, res) => {
  res.render("createmsg", { error: null });
});

msgRouter.post(
  "/createmsg",
  ensureAuthenticated,
  msgController.create_message
);

msgRouter.post("/delete/:message_id",ensureAdmin,msgController.delete_message);














module.exports = msgRouter;
