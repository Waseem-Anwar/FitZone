const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/auth");
const { safeUser } = require("../utils");
router.get("/me", protect, (req, res) =>
  res.json({ user: safeUser(req.user) }),
);
router.put("/me", protect, async (req, res, next) => {
  try {
    const { name, phone } = req.body;
    if (name !== undefined) req.user.name = name.trim();
    if (phone !== undefined) req.user.phone = phone.trim();
    await req.user.save();
    res.json({ user: safeUser(req.user) });
  } catch (e) {
    next(e);
  }
});
router.put("/me/password", protect, async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id).select("+password");
    if (!currentPassword || !newPassword || newPassword.length < 8)
      return res
        .status(400)
        .json({
          message:
            "Enter current password and a new password of at least 8 characters.",
        });
    if (!(await bcrypt.compare(currentPassword, user.password)))
      return res
        .status(400)
        .json({ message: "Current password is incorrect." });
    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();
    res.json({ message: "Password updated." });
  } catch (e) {
    next(e);
  }
});
router.get("/", protect, adminOnly, async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ users: users.map(safeUser) });
  } catch (e) {
    next(e);
  }
});
router.patch("/:id/status", protect, adminOnly, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found." });
    if (user.role === "admin")
      return res
        .status(400)
        .json({ message: "Admin accounts cannot be disabled here." });
    user.isActive = !!req.body.isActive;
    await user.save();
    res.json({ user: safeUser(user) });
  } catch (e) {
    next(e);
  }
});
router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found." });
    if (user.role === "admin")
      return res.status(400).json({ message: "Cannot delete admin account." });
    await user.deleteOne();
    res.json({ message: "User deleted." });
  } catch (e) {
    next(e);
  }
});
module.exports = router;
