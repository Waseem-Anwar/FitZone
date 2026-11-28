const router = require("express").Router();
const { protect, adminOnly } = require("../middleware/auth");
const User = require("../models/User"),
  Trainer = require("../models/Trainer"),
  Membership = require("../models/Membership"),
  Booking = require("../models/Booking"),
  Contact = require("../models/Contact"),
  Payment = require("../models/Payment");
router.get("/stats", protect, adminOnly, async (req, res, next) => {
  try {
    const [
      users,
      trainers,
      memberships,
      bookings,
      pending,
      contacts,
      unread,
      paid,
    ] = await Promise.all([
      User.countDocuments({ role: "user" }),
      Trainer.countDocuments(),
      Membership.countDocuments(),
      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Contact.countDocuments(),
      Contact.countDocuments({ isRead: false }),
      Payment.aggregate([
        { $match: { status: "paid" } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]),
    ]);
    res.json({
      stats: {
        users,
        trainers,
        memberships,
        bookings,
        pending,
        contacts,
        unread,
        recordedRevenue: paid[0]?.total || 0,
      },
    });
  } catch (e) {
    next(e);
  }
});
module.exports = router;
