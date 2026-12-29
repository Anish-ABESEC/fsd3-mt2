const Item = require('../models/Item');

// @desc    Get live dashboard statistics from MongoDB
// @route   GET /api/dashboard
const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalReports,
      totalLost,
      totalFound,
      totalOpen,
      totalReturned,
      recentReports,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: 'Lost' }),
      Item.countDocuments({ reportType: 'Found' }),
      Item.countDocuments({ status: 'Open' }),
      Item.countDocuments({ status: 'Returned' }),
      Item.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('itemName reportType category location status reportDate createdAt'),
    ]);

    return res.status(200).json({
      success: true,
      totalReports,
      totalLost,
      totalFound,
      totalOpen,
      totalReturned,
      recentReports,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getDashboardStats,
};
