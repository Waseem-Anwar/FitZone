const router = require("express").Router();
const Membership = require("../models/Membership");
const { protect, adminOnly } = require("../middleware/auth");
router.get("/", async (req, res, next) => {
  try {
    res.json({
      memberships: await Membership.find({ isActive: true }).sort({ price: 1 }),
    });
  } catch (e) {
    next(e);
  }
});
router.get("/admin/all", protect, adminOnly, async (req, res, next) => {
  try {
    res.json({ memberships: await Membership.find().sort({ price: 1 }) });
  } catch (e) {
    next(e);
  }
});
router.post("/", protect, adminOnly, async (req, res, next) => {
  try {
    const m = await Membership.create(req.body);
    res.status(201).json({ membership: m });
  } catch (e) {
    next(e);
  }
});
router.put("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const m = await Membership.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!m) return res.status(404).json({ message: "Plan not found." });
    res.json({ membership: m });
  } catch (e) {
    next(e);
  }
});
router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const m = await Membership.findByIdAndDelete(req.params.id);
    if (!m) return res.status(404).json({ message: "Plan not found." });
    res.json({ message: "Plan deleted." });
  } catch (e) {
    next(e);
  }
});
module.exports = router;
