const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Cart = require('./models/Cart');
const Order = require('./models/Order');

const MONGODB_URI = 'mongodb://localhost:27017/luxe-ecommerce';

const seedDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Successfully connected to MongoDB.');

    // 1. Clear database collections
    console.log('Clearing existing database collections...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Cart.deleteMany({});
    await Order.deleteMany({});
    console.log('Collections cleared.');

    // 2. Create Users (passwords will be hashed via the pre-save hook in User.js)
    console.log('Creating seed users...');
    const adminUser = new User({
      name: 'Luxe Admin',
      email: 'admin@test.com',
      password: 'Admin123!',
      role: 'admin',
      address: {
        street: '100 Admin HQ Way',
        city: 'San Francisco',
        state: 'CA',
        zip: '94103',
        country: 'USA'
      }
    });

    const regularUser = new User({
      name: 'Jane Customer',
      email: 'user@test.com',
      password: 'User123!',
      role: 'user',
      address: {
        street: '200 Client Residences',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'USA'
      }
    });

    await adminUser.save();
    await regularUser.save();
    console.log('Users created successfully:');
    console.log(`- Admin: ${adminUser.email} (pass: Admin123!)`);
    console.log(`- User: ${regularUser.email} (pass: User123!)`);

    // 3. Define 12 sample products across 4 categories
    console.log('Creating sample products...');
    const productsData = [
      // CATEGORY: Watches
      {
        name: 'Classic Chronograph',
        description: 'A timeless timepiece featuring a stainless steel casing, precision quartz movement, and an interchangeable hand-stitched premium leather band.',
        price: 199.00,
        stock: 15,
        category: 'Watches',
        images: [{ url: 'https://picsum.photos/id/353/600/600', public_id: 'prod_watch_1' }],
        ratings: { average: 4.8, count: 2 },
        reviews: [
          {
            user: regularUser._id,
            rating: 5,
            comment: 'Incredible build quality. It looks and feels much more premium than its price suggests!'
          },
          {
            user: regularUser._id,
            rating: 4,
            comment: 'Very elegant, strap is slightly stiff at first but breaks in nicely.'
          }
        ],
        createdBy: adminUser._id
      },
      {
        name: 'Smart Fit Pro',
        description: 'A hybrid smartwatch combining a mechanical aesthetic with cutting-edge health tracking metrics, sleep analysis, and Bluetooth smart alerts.',
        price: 249.00,
        stock: 20,
        category: 'Watches',
        images: [{ url: 'https://picsum.photos/id/1025/600/600', public_id: 'prod_watch_2' }],
        ratings: { average: 4.5, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 4,
            comment: 'Great features and the battery lasts almost a full week.'
          }
        ],
        createdBy: adminUser._id
      },
      {
        name: 'Rose Gold Minimalist',
        description: 'Ultra-thin watches designed with clean geometry, rose gold detailing, and a sleek mesh strap for daytime and evening settings.',
        price: 179.00,
        stock: 8,
        category: 'Watches',
        images: [{ url: 'https://picsum.photos/id/408/600/600', public_id: 'prod_watch_3' }],
        ratings: { average: 5.0, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 5,
            comment: 'Stunning minimalist design. I get compliments every time I wear it.'
          }
        ],
        createdBy: adminUser._id
      },

      // CATEGORY: Jewelry
      {
        name: 'Diamond Stud Earrings',
        description: 'Classic round-cut certified diamonds set in elegant 14k white gold baskets with secure butterfly backings.',
        price: 499.00,
        stock: 5,
        category: 'Jewelry',
        images: [{ url: 'https://picsum.photos/id/526/600/600', public_id: 'prod_jewel_1' }],
        ratings: { average: 4.9, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 5,
            comment: 'Beautiful sparkle. Package arrived securely.'
          }
        ],
        createdBy: adminUser._id
      },
      {
        name: 'Gold Link Chain',
        description: 'Solid 18k yellow gold flat-link chain necklace, finished with a heavy-duty lobster clasp. Designed to be worn solo or with pendants.',
        price: 299.00,
        stock: 12,
        category: 'Jewelry',
        images: [{ url: 'https://picsum.photos/id/617/600/600', public_id: 'prod_jewel_2' }],
        ratings: { average: 4.0, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 4,
            comment: 'Good weight and length. Shipped fast.'
          }
        ],
        createdBy: adminUser._id
      },
      {
        name: 'Silver Bangle',
        description: 'Handcrafted .925 sterling silver hammered slip-on bangle with an organic textured finish.',
        price: 149.00,
        stock: 25,
        category: 'Jewelry',
        images: [{ url: 'https://picsum.photos/id/696/600/600', public_id: 'prod_jewel_3' }],
        ratings: { average: 4.7, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 5,
            comment: 'Simple, rustic, and sits nicely on the wrist.'
          }
        ],
        createdBy: adminUser._id
      },

      // CATEGORY: Accessories
      {
        name: 'Polarized Sunglasses',
        description: 'Premium acetate frame sunglasses fitted with polarized UV400 protective lenses to eliminate road and water glare.',
        price: 89.00,
        stock: 30,
        category: 'Accessories',
        images: [{ url: 'https://picsum.photos/id/648/600/600', public_id: 'prod_acc_1' }],
        ratings: { average: 4.6, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 5,
            comment: 'Lenses are incredibly clear. Perfect for driving.'
          }
        ],
        createdBy: adminUser._id
      },
      {
        name: 'Cashmere Scarf',
        description: 'Woven from 100% pure Himalayan cashmere. Exquisitely soft, warm, and finished with delicate fringe details.',
        price: 129.00,
        stock: 10,
        category: 'Accessories',
        images: [{ url: 'https://picsum.photos/id/655/600/600', public_id: 'prod_acc_2' }],
        ratings: { average: 5.0, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 5,
            comment: 'Luxurious feel. Keeps me warm during chilly flights.'
          }
        ],
        createdBy: adminUser._id
      },
      {
        name: 'Wool Beanie',
        description: 'Rib-knit watch cap made from extrafine merino wool, featuring a fold-over cuff and double-layer warmth.',
        price: 45.00,
        stock: 50,
        category: 'Accessories',
        images: [{ url: 'https://picsum.photos/id/824/600/600', public_id: 'prod_acc_3' }],
        ratings: { average: 4.3, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 4,
            comment: 'Cozy and fits well without stretching out.'
          }
        ],
        createdBy: adminUser._id
      },

      // CATEGORY: Leather Goods
      {
        name: 'Leather Bi-Fold Wallet',
        description: 'Slim vegetable-tanned full-grain leather wallet with 6 card slots, a cash slot, and RFID shielding lining.',
        price: 75.00,
        stock: 40,
        category: 'Leather Goods',
        images: [{ url: 'https://picsum.photos/id/797/600/600', public_id: 'prod_leather_1' }],
        ratings: { average: 4.8, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 5,
            comment: 'The leather is high quality and starting to develop a nice patina.'
          }
        ],
        createdBy: adminUser._id
      },
      {
        name: 'Saddle Messenger Bag',
        description: 'A structured satchel made from waxed canvas and heavy harness leather. Fits up to a 15-inch laptop with internal organizer pockets.',
        price: 320.00,
        stock: 6,
        category: 'Leather Goods',
        images: [{ url: 'https://picsum.photos/id/835/600/600', public_id: 'prod_leather_2' }],
        ratings: { average: 4.7, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 5,
            comment: 'Great bag for work. Extremely durable straps.'
          }
        ],
        createdBy: adminUser._id
      },
      {
        name: 'Duffle Travel Bag',
        description: 'A spacious weekender bag crafted from water-resistant top-grain leather with brass hardware and an adjustable shoulder strap.',
        price: 450.00,
        stock: 4,
        category: 'Leather Goods',
        images: [{ url: 'https://picsum.photos/id/841/600/600', public_id: 'prod_leather_3' }],
        ratings: { average: 5.0, count: 1 },
        reviews: [
          {
            user: regularUser._id,
            rating: 5,
            comment: 'The ultimate travel companion. Worth every dollar.'
          }
        ],
        createdBy: adminUser._id
      }
    ];

    await Product.insertMany(productsData);
    console.log('Sample products seeded successfully.');

    console.log('Data seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
