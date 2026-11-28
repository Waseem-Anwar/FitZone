const router = require("express").Router();
const Booking = require("../models/Booking");
const Membership = require("../models/Membership");
const Payment = require("../models/Payment");
const { protect, adminOnly } = require("../middleware/auth");
router.post("/", protect, async (req, res, next) => {
  try {
    const membership = await Membership.findOne({
      _id: req.body.membershipId,
      isActive: true,
    });
    if (!membership)
      return res.status(404).json({ message: "Membership plan not found." });
    const pending = await Booking.findOne({
      user: req.user.id,
      status: "pending",
    });
    if (pending)
      return res
        .status(409)
        .json({ message: "You already have a pending membership request." });
    const booking = await Booking.create({
      user: req.user.id,
      membership: membership._id,
      notes: req.body.notes || "",
    });
    await Payment.create({
      user: req.user.id,
      booking: booking._id,
      amount: membership.price,
      status: "unpaid",
      method: "manual",
    });
    res.status(201).json({ booking: await booking.populate("membership") });
  } catch (e) {
    next(e);
  }
});
router.get("/mine", protect, async (req, res, next) => {
  try {
    res.json({
      bookings: await Booking.find({ user: req.user.id })
        .populate("membership")
        .sort({ createdAt: -1 }),
    });
  } catch (e) {
    next(e);
  }
});
router.get("/", protect, adminOnly, async (req, res, next) => {
  try {
    res.json({
      bookings: await Booking.find()
        .populate("user", "name email phone")
        .populate("membership")
        .sort({ createdAt: -1 }),
    });
  } catch (e) {
    next(e);
  }
});
router.patch("/:id/status", protect, adminOnly, async (req, res, next) => {
  try {
    if (!["approved", "rejected", "expired"].includes(req.body.status))
      return res.status(400).json({ message: "Invalid booking status." });
    const b = await Booking.findById(req.params.id).populate("membership");
    if (!b) return res.status(404).json({ message: "Booking not found." });
    b.status = req.body.status;
    if (req.body.status === "approved") {
      b.startDate = new Date();
      b.endDate = new Date();
      b.endDate.setMonth(
        b.endDate.getMonth() + (b.membership?.durationMonths || 1),
      );
    }
    await b.save();
    res.json({ booking: b });
  } catch (e) {
    next(e);
  }
});
module.exports = router;
