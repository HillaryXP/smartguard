const express = require('express');
const router = express.Router();
const axios = require('axios');

// GET /api/barcode/:barcode
router.get('/:barcode', async (req, res) => {
  try {
    const { barcode } = req.params;
    const response = await axios.get(
      `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`,
      { timeout: 8000 }
    );
    const data = response.data;
    if (data.status !== 1 || !data.product) {
      return res.json({ found: false });
    }
    const p = data.product;
    res.json({
      found: true,
      name: p.product_name || p.product_name_en || '',
      brand: p.brands || '',
      category: p.categories || '',
      imageUrl: p.image_url || p.image_front_url || '',
    });
  } catch (err) {
    res.status(500).json({ found: false, message: err.message });
  }
});

module.exports = router;
