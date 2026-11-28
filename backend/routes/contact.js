const router = require("express").Router();
const Contact = require("../models/Contact");
const { protect, adminOnly } = require("../middleware/auth");
router.post("/", async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !subject || !message)
      return res
        .status(400)
        .json({ message: "Please complete all required fields." });
    const item = await Contact.create({ name, email, phone, subject, message });
    res
      .status(201)
      .json({ message: "Thanks! Your message has been sent.", contact: item });
  } catch (e) {
    next(e);
  }
});
router.get("/", protect, adminOnly, async (req, res, next) => {
  try {
    res.json({ contacts: await Contact.find().sort({ createdAt: -1 }) });
  } catch (e) {
    next(e);
  }
});
router.patch("/:id/read", protect, adminOnly, async (req, res, next) => {
  try {
    const c = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true },
    );
    if (!c) return res.status(404).json({ message: "Message not found." });
    res.json({ contact: c });
  } catch (e) {
    next(e);
  }
});
router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const c = await Contact.findByIdAndDelete(req.params.id);
    if (!c) return res.status(404).json({ message: "Message not found." });
    res.json({ message: "Message deleted." });
  } catch (e) {
    next(e);
  }
});
module.exports = router;
