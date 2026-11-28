require("dotenv").config();
const mongoose = require("mongoose"),
  bcrypt = require("bcryptjs");
const User = require("../models/User"),
  Trainer = require("../models/Trainer"),
  Membership = require("../models/Membership");
(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const email = (
      process.env.SEED_ADMIN_EMAIL || "admin@fitzone.local"
    ).toLowerCase();
    const password = process.env.SEED_ADMIN_PASSWORD || "Admin@12345";
    let admin = await User.findOne({ email });
    if (!admin) {
      admin = await User.create({
        name: process.env.SEED_ADMIN_NAME || "FitZone Admin",
        email,
        password: await bcrypt.hash(password, 12),
        role: "admin",
      });
      console.log("Admin created:", email);
    } else {
      admin.password = await bcrypt.hash(password, 12);
      admin.role = "admin";
      await admin.save();
      console.log("Admin password updated:", email);
    }
    const plans = [
      {
        name: "Basic",
        price: 3000,
        durationMonths: 1,
        features: ["Gym Access", "Basic Equipment", "Locker Facility"],
        description: "A strong start to your fitness journey.",
      },
      {
        name: "Standard",
        price: 5000,
        durationMonths: 1,
        features: [
          "Full Gym Access",
          "Cardio Training",
          "Group Classes",
          "Locker Facility",
        ],
        description: "More variety, more progress.",
        popular: true,
      },
      {
        name: "Premium",
        price: 8000,
        durationMonths: 1,
        features: [
          "All Standard Features",
          "Personal Training",
          "Diet Guidance",
          "Priority Support",
        ],
        description: "The complete FitZone experience.",
      },
    ];
    for (const p of plans)
      await Membership.updateOne(
        { name: p.name },
        { $setOnInsert: p },
        { upsert: true },
      );
    const trainers = [
      {
        name: " Waseem Anwar",
        specialty: "Strength Coach",
        experience: "5+ Years",
        description: "Build strength and confidence with structured coaching.",
        image:
          "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600",
      },
      {
        name: "Awais Lakhair",
        specialty: "Fitness Coach",
        experience: "6+ Years",
        description: "Personalized fitness coaching for sustainable progress.",
        image:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600",
      },
      {
        name: "M Soomar",
        specialty: "Nutrition Expert",
        experience: "7+ Years",
        description: "Practical nutrition guidance to support your training.",
        image:
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377d7?w=600",
      },
      {
        name: "Arshad Lochi ",
        specialty: "Yoga Trainer",
        experience: "5+ Years",
        description: "Improve mobility, balance and mindful movement.",
        image:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
      },
    ];
    for (const t of trainers)
      await Trainer.updateOne(
        { name: t.name },
        { $setOnInsert: t },
        { upsert: true },
      );
    console.log("FitZone seed complete.");
    await mongoose.disconnect();
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
