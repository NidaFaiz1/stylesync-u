const router = require("express").Router();
const Accessory = require("../models/Accessory");

// Sirf parhne wala route: koi bahar se data add/delete nahi kar sakta
router.get("/", async (req, res) => {
  try {
    const filter = {};
    for (const key of ['category', 'color']) {
      if (req.query[key]) filter[key] = String(req.query[key]);
    }
    const data = await Accessory.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Could not fetch data" });
  }
});

module.exports = router;
