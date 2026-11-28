const router = require("express").Router();
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { signToken, safeUser } = require("../utils");
const { protect } = require("../middleware/auth");
const validate = (req, res, next) => {
  const e = validationResult(req);
  if (!e.isEmpty()) return res.status(400).json({ message: e.array()[0].msg });
  next();
};
router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters"),
  ],
  validate,
  async (req, res, next) => {
    try {
      const { name, email, password, phone = "" } = req.body;
      if (await User.findOne({ email: email.toLowerCase() }))
        return res
          .status(409)
          .json({ message: "Email is already registered." });
      const user = await User.create({
        name,
        email,
        phone,
        password: await bcrypt.hash(password, 12),
      });
      res.status(201).json({ token: signToken(user), user: safeUser(user) });
    } catch (e) {
      next(e);
    }
  },
);
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Enter a valid email"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validate,
  async (req, res, next) => {
    try {
      const user = await User.findOne({
        email: req.body.email.toLowerCase(),
      }).select("+password");
      if (!user || !(await bcrypt.compare(req.body.password, user.password)))
        return res
          .status(401)
          .json({ message: "Incorrect email or password." });
      if (!user.isActive)
        return res.status(403).json({ message: "Your account is disabled." });
      res.json({ token: signToken(user), user: safeUser(user) });
    } catch (e) {
      next(e);
    }
  },
);
router.get("/me", protect, (req, res) =>
  res.json({ user: safeUser(req.user) }),
);
module.exports = router;
