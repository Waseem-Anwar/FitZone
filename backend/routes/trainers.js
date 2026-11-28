const router = require("express").Router();
const Trainer = require("../models/Trainer");
const { protect, adminOnly } = require("../middleware/auth");
router.get("/", async (req, res, next) => {
  try {
    res.json({
      trainers: await Trainer.find({ isActive: true }).sort({ createdAt: -1 }),
    });
  } catch (e) {
    next(e);
  }
});
router.get("/admin/all", protect, adminOnly, async (req, res, next) => {
  try {
    res.json({ trainers: await Trainer.find().sort({ createdAt: -1 }) });
  } catch (e) {
    next(e);
  }
});
router.post("/", protect, adminOnly, async (req, res, next) => {
  try {
    const t = await Trainer.create(req.body);
    res.status(201).json({ trainer: t });
  } catch (e) {
    next(e);
  }
});
router.put("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const t = await Trainer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!t) return res.status(404).json({ message: "Trainer not found." });
    res.json({ trainer: t });
  } catch (e) {
    next(e);
  }
});
router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const t = await Trainer.findByIdAndDelete(req.params.id);
    if (!t) return res.status(404).json({ message: "Trainer not found." });
    res.json({ message: "Trainer deleted." });
  } catch (e) {
    next(e);
  }
});
module.exports = router;
