const mongoose = require('mongoose');

const websiteContentSchema = new mongoose.Schema({
  heroTitle: {
    type: String,
    required: true,
    trim: true,
  },
  heroSubtitle: {
    type: String,
    required: true,
    trim: true,
  },
  projectOverview: {
    type: String,
    required: true,
  },
  nearbyConnectivity: {
    type: String,
    required: true,
  },
  amenities: [{
    type: String,
    trim: true,
  }],
  aboutUs: {
    type: String,
    required: true,
  },
  constructionUpdates: [{
    title: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      required: true,
      trim: true,
    },
  }],
  faqs: [{
    question: {
      type: String,
      required: true,
      trim: true,
    },
    answer: {
      type: String,
      required: true,
      trim: true,
    },
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('WebsiteContent', websiteContentSchema);
