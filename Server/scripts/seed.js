require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const WebsiteContent = require('../models/WebsiteContent');
const connectDB = require('../config/db');

const seedData = async () => {
  try {
    await connectDB();
    // Clear existing data
    await Admin.deleteMany({});
    await WebsiteContent.deleteMany({});
    console.log('Existing data cleared');

    // Seed admin user
    const admin = await Admin.create({
      email: 'admin@gmail.com',
      password: '1234', // Will be hashed automatically by the pre-save hook
      role: 'admin',
    });

    console.log('Admin user created:', admin.email);

    // Seed website content
    const content = await WebsiteContent.create({
      heroTitle: 'Welcome to Luxury Living',
      heroSubtitle: 'Your Dream Home Awaits in the Heart of the City',
      projectOverview: 'Experience unparalleled luxury in our premium residential project. Featuring state-of-the-art amenities, modern architecture, and prime location, this is where your dream lifestyle becomes reality. Our project spans across 5 acres with 200+ premium apartments ranging from 2BHK to 4BHK configurations.',
      nearbyConnectivity: 'Located in the prime area with excellent connectivity. Metro station 500m away, International Airport 12km, IT Parks 3km, Premium Schools 1km, Shopping Malls 2km, Hospitals 1.5km. Well connected to all major city hubs via express highways and public transport.',
      amenities: [
        'Swimming Pool',
        'Gym & Fitness Center',
        'Children\'s Play Area',
        'Clubhouse',
        'Landscaped Gardens',
        '24/7 Security',
        'Power Backup',
        'Parking Space',
        'Jogging Track',
        'Indoor Games Room',
      ],
      aboutUs: 'We are a leading real estate developer with over 20 years of experience in creating exceptional living spaces. Our commitment to quality, innovation, and customer satisfaction has made us one of the most trusted names in the industry. We have successfully delivered 50+ projects, housing over 10,000 happy families across the country.',
      constructionUpdates: [
        {
          title: 'Foundation Work',
          status: 'Completed',
        },
        {
          title: 'Structure - Ground to 5th Floor',
          status: 'Completed',
        },
        {
          title: 'Structure - 6th to 10th Floor',
          status: 'In Progress',
        },
        {
          title: 'Interior Work',
          status: 'Upcoming',
        },
        {
          title: 'Final Finishing',
          status: 'Upcoming',
        },
      ],
      faqs: [
        {
          question: 'What is the possession date?',
          answer: 'The expected possession date is December 2026. We are committed to timely delivery.',
        },
        {
          question: 'What are the payment plans available?',
          answer: 'We offer flexible payment plans including construction-linked, down payment, and bank loan assistance.',
        },
        {
          question: 'Is home loan assistance available?',
          answer: 'Yes, we have tie-ups with leading banks and financial institutions for easy home loan processing.',
        },
        {
          question: 'What is the RERA registration number?',
          answer: 'Our project is RERA registered. Registration number: RERA/2024/12345678.',
        },
        {
          question: 'Are there any additional charges?',
          answer: 'Additional charges include car parking, club membership, and maintenance deposits as per agreement.',
        },
      ],
    });

    console.log('Website content seeded successfully');
    console.log('\n--- Seed Summary ---');
    console.log('Admin Email: admin@gmail.com');
    console.log('Admin Password: 1234');
    console.log('Website content loaded with sample data');
    console.log('-------------------\n');

    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error);
    process.exit(1);
  }
};

seedData();
