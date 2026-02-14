const WebsiteContent = require('../models/WebsiteContent');

// @desc    Get website content
// @route   GET /api/content
// @access  Public
const getContent = async (req, res, next) => {
  try {
    const content = await WebsiteContent.findOne();
    
    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found',
      });
    }

    res.status(200).json({
      success: true,
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update website content
// @route   PUT /api/admin/content
// @access  Private (Admin only)
const updateContent = async (req, res, next) => {
  try {
    const {
      heroTitle,
      heroSubtitle,
      projectOverview,
      nearbyConnectivity,
      amenities,
      aboutUs,
      constructionUpdates,
      faqs,
    } = req.body;

    // Find existing content or create new
    let content = await WebsiteContent.findOne();

    if (!content) {
      content = await WebsiteContent.create(req.body);
    } else {
      // Update fields
      if (heroTitle !== undefined) content.heroTitle = heroTitle;
      if (heroSubtitle !== undefined) content.heroSubtitle = heroSubtitle;
      if (projectOverview !== undefined) content.projectOverview = projectOverview;
      if (nearbyConnectivity !== undefined) content.nearbyConnectivity = nearbyConnectivity;
      if (amenities !== undefined) content.amenities = amenities;
      if (aboutUs !== undefined) content.aboutUs = aboutUs;
      if (constructionUpdates !== undefined) content.constructionUpdates = constructionUpdates;
      if (faqs !== undefined) content.faqs = faqs;

      await content.save();
    }

    res.status(200).json({
      success: true,
      message: 'Content updated successfully',
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getContent,
  updateContent,
};
