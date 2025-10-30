const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Car = require('./models/Car');

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Car.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@carrentalsystem.com',
      password: 'admin123',
      phone: '1234567890',
      role: 'admin'
    });
    console.log('Admin user created:', admin.email);

    // Create sample cars
    const sampleCars = [
      {
        name: 'Toyota Camry',
        model: 'Camry 2023',
        year: 2023,
        type: 'Sedan',
        seats: 5,
        transmission: 'Automatic',
        fuelType: 'Petrol',
        pricePerDay: 50,
        features: ['AC', 'GPS', 'Bluetooth', 'Backup Camera'],
        images: ['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=500'],
        isAvailable: true
      },
      {
        name: 'Honda CR-V',
        model: 'CR-V 2023',
        year: 2023,
        type: 'SUV',
        seats: 7,
        transmission: 'Automatic',
        fuelType: 'Hybrid',
        pricePerDay: 75,
        features: ['AC', 'GPS', 'Sunroof', 'Leather Seats'],
        images: ['https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500'],
        isAvailable: true
      },
      {
        name: 'BMW 5 Series',
        model: '530i 2023',
        year: 2023,
        type: 'Luxury',
        seats: 5,
        transmission: 'Automatic',
        fuelType: 'Petrol',
        pricePerDay: 120,
        features: ['AC', 'GPS', 'Premium Sound', 'Heated Seats', 'Panoramic Roof'],
        images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500'],
        isAvailable: true
      },
      {
        name: 'Tesla Model 3',
        model: 'Model 3 2023',
        year: 2023,
        type: 'Luxury',
        seats: 5,
        transmission: 'Automatic',
        fuelType: 'Electric',
        pricePerDay: 100,
        features: ['Autopilot', 'GPS', 'Premium Sound', 'Glass Roof'],
        images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500'],
        isAvailable: true
      },
      {
        name: 'Ford Transit',
        model: 'Transit 2023',
        year: 2023,
        type: 'Van',
        seats: 12,
        transmission: 'Manual',
        fuelType: 'Diesel',
        pricePerDay: 90,
        features: ['AC', 'GPS', 'Large Cargo Space'],
        images: ['https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=500'],
        isAvailable: true
      },
      {
        name: 'Hyundai i10',
        model: 'i10 2023',
        year: 2023,
        type: 'Economy',
        seats: 4,
        transmission: 'Manual',
        fuelType: 'Petrol',
        pricePerDay: 30,
        features: ['AC', 'Bluetooth'],
        images: ['https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=500'],
        isAvailable: true
      }
    ];

    const cars = await Car.insertMany(sampleCars);
    console.log(`${cars.length} sample cars created`);

    console.log('\n=== Database Seeded Successfully ===');
    console.log('\nAdmin Login Credentials:');
    console.log('Email: admin@carrentalsystem.com');
    console.log('Password: admin123');
    console.log('\nYou can now login to the admin panel!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
