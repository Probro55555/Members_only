const { Router } = require("express");
const userController = require("../controllers/userController");

const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const authRouter = Router();
require("../config/passport");

/* authRouter.get("/", (req, res) => res.render("index", { user: req.user })); */
authRouter.get("/",userController.getMessages);
authRouter.get("/signup", (req, res) => res.render("sign_up"));
authRouter.post("/signup", userController.add_user);
function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/");
}

authRouter.get("/secret", ensureAuthenticated, (req, res) => {
  res.render("secret", { error: null });
});

authRouter.post(
  "/secret",
  ensureAuthenticated,
  userController.update_user_membership
);




authRouter.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/",
    failureMessage: true,
  }),
);
authRouter.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
});

module.exports = authRouter;
