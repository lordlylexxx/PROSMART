const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// MongoDB Connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/prosmart');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// User Model (inline to avoid import issues)
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false
  },
  phone: {
    type: String,
    trim: true
  },
  role: {
    type: String,
    enum: ['admin', 'owner', 'client'],
    default: 'client'
  },
  company: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  documents: [{
    type: String
  }],
  verified: {
    type: Boolean,
    default: false
  },
  budget: {
    type: String
  },
  preferredLocation: {
    type: String
  },
  savedUnits: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Encrypt password method
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

// Demo accounts to seed
const demoAccounts = [
  {
    name: 'Admin User',
    email: 'admin@prosmart.com',
    password: 'admin123',
    phone: '09123456789',
    role: 'admin',
    verified: true
  },
  {
    name: 'Property Owner',
    email: 'owner@prosmart.com',
    password: 'owner123',
    phone: '09123456780',
    role: 'owner',
    company: 'ProSmart Properties',
    verified: true
  },
  {
    name: 'Demo Client',
    email: 'client@prosmart.com',
    password: 'client123',
    phone: '09123456770',
    role: 'client',
    verified: true
  }
];

const seedDemoAccounts = async () => {
  try {
    await connectDB();

    console.log('\n=== Seeding Demo Accounts ===\n');

    for (const account of demoAccounts) {
      // Check if user already exists
      const existingUser = await User.findOne({ email: account.email });
      
      if (existingUser) {
        console.log(`✓ User already exists: ${account.email} (${account.role})`);
        
        // Update password to ensure it matches (in case it was changed)
        const salt = await bcrypt.genSalt(10);
        existingUser.password = await bcrypt.hash(account.password, salt);
        existingUser.verified = true;
        await existingUser.save();
        console.log(`  → Password updated to: ${account.password}`);
      } else {
        // Create new user
        const user = await User.create(account);
        console.log(`✓ Created user: ${user.email} (${user.role}) - Password: ${account.password}`);
      }
    }

    console.log('\n=== Demo Accounts Seeded Successfully ===');
    console.log('\nDemo Login Credentials:');
    console.log('  Admin:  admin@prosmart.com / admin123');
    console.log('  Owner:  owner@prosmart.com / owner123');
    console.log('  Client: client@prosmart.com / client123');
    console.log('\n=========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error.message);
    process.exit(1);
  }
};

// Run the seed
seedDemoAccounts();

