const mongoose = require('mongoose');
const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env') });

// MongoDB Connection
const connectDB = require('../config/db');

// Listing Model
const Listing = require('../models/Listing');

// Location mapping - Excel locations to standardized names
const locationMapping = {
  'MAKATI CITY': 'Makati',
  'MAKATI': 'Makati',
  'MANDALUYONG CITY': 'Mandaluyong',
  'MANDALUYONG': 'Mandaluyong',
  'ORTIGAS': 'Ortigas',
  'PARANAQUE CITY': 'Paranaque',
  'PARANAQUE': 'Paranaque',
  'PASAY CITY': 'Pasay',
  'PASAY': 'Pasay',
  'TAGUIG CITY': 'Taguig',
  'TAGUIG': 'Taguig',
  'BGC': 'Taguig',
  'BONIFACIO GLOBAL CITY': 'Taguig'
};

// Get all image folders from the marketing folder
const getImageFolders = () => {
  const marketingPath = path.join(__dirname, '..', '..', 'public', 'ProSmart Estate - Win Marketing');
  const locations = {};
  
  if (!fs.existsSync(marketingPath)) {
    console.log('Marketing folder not found:', marketingPath);
    return locations;
  }
  
  const locationFolders = fs.readdirSync(marketingPath);
  
  for (const locFolder of locationFolders) {
    // Skip hidden files and non-directories
    if (locFolder.startsWith('.') || locFolder === 'DS_Store') continue;
    
    const locPath = path.join(marketingPath, locFolder);
    const stat = fs.statSync(locPath);
    
    if (stat.isDirectory()) {
      // Map folder name to standardized location
      const standardizedLoc = locationMapping[locFolder.toUpperCase()] || locFolder;
      locations[standardizedLoc] = [];
      
      try {
        const unitFolders = fs.readdirSync(locPath);
        
        for (const unitFolder of unitFolders) {
          // Skip hidden files
          if (unitFolder.startsWith('.') || unitFolder === 'DS_Store') continue;
          
          const unitPath = path.join(locPath, unitFolder);
          const unitStat = fs.statSync(unitPath);
          
          if (unitStat.isDirectory()) {
            const files = fs.readdirSync(unitPath);
            const imageFiles = files.filter(f => 
              /\.(jpg|jpeg|png|gif|webp)$/i.test(f)
            );
            
            if (imageFiles.length > 0) {
              const imagePaths = imageFiles.map(f => 
                `ProSmart Estate - Win Marketing/${locFolder}/${unitFolder}/${f}`
              );
              
              locations[standardizedLoc].push({
                folderName: unitFolder,
                normalizedName: unitFolder.toLowerCase().replace(/[^a-z0-9]/g, ''),
                images: imagePaths
              });
            }
          }
        }
      } catch (err) {
        console.log(`Error reading location ${locFolder}:`, err.message);
      }
    }
  }
  
  return locations;
};

// Normalize text for matching - keep more details
const normalizeText = (text) => {
  if (!text) return '';
  return text.toString().toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')  // Replace special chars with space
    .replace(/\s+/g, ' ')            // Replace multiple spaces
    .trim();
};

// Calculate similarity between condo name and image folder
const calculateSimilarity = (condoName, tower, folderName) => {
  const normalizedCondo = normalizeText(condoName);
  const normalizedTower = tower ? normalizeText(tower) : '';
  const normalizedFolder = normalizeText(folderName);
  
  let maxScore = 0;
  
  // 1. Exact match with condo name (highest priority)
  if (normalizedFolder === normalizedCondo) {
    maxScore = Math.max(maxScore, 100);
  }
  
  // 2. Condo name contains folder or vice versa
  if (normalizedFolder.includes(normalizedCondo) || normalizedCondo.includes(normalizedFolder)) {
    maxScore = Math.max(maxScore, 90);
  }
  
  // 3. Tower name match
  if (normalizedTower && normalizedFolder.includes(normalizedTower)) {
    maxScore = Math.max(maxScore, 85);
  }
  
  // 4. Partial word match - split into words and check
  const condoWords = normalizedCondo.split(' ').filter(w => w.length > 2);
  const folderWords = normalizedFolder.split(' ').filter(w => w.length > 2);
  
  let wordMatches = 0;
  for (const cWord of condoWords) {
    for (const fWord of folderWords) {
      if (cWord.includes(fWord) || fWord.includes(cWord)) {
        wordMatches++;
      }
    }
  }
  
  if (condoWords.length > 0 || folderWords.length > 0) {
    const wordScore = (wordMatches / Math.max(condoWords.length, folderWords.length)) * 80;
    maxScore = Math.max(maxScore, wordScore);
  }
  
  return maxScore;
};

// Find matching images with improved algorithm
const findMatchingImages = (condoName, location, tower, imageFolders) => {
  // First try within the specified location
  let locationFolders = imageFolders[location] || [];
  
  let bestMatch = null;
  let bestScore = 0;
  
  // Check in specified location first
  for (const folder of locationFolders) {
    const score = calculateSimilarity(condoName, tower, folder.folderName);
    if (score > bestScore) {
      bestScore = score;
      bestMatch = folder;
    }
  }
  
  // If no good match in location, search ALL locations
  if (bestScore < 50) {
    for (const [loc, folders] of Object.entries(imageFolders)) {
      for (const folder of folders) {
        const score = calculateSimilarity(condoName, tower, folder.folderName);
        if (score > bestScore) {
          bestScore = score;
          bestMatch = folder;
        }
      }
    }
  }
  
  // Threshold: 50% match required
  if (bestScore >= 50) {
    return bestMatch.images;
  }
  
  return [];
};

// Escape regex special characters
const escapeRegExp = (string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

// Main import function
const importListings = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
    
    const excelPath = path.join(__dirname, '..', '..', 'public', 'PROPERTY LISTINGS 2026.xlsx');
    
    if (!fs.existsSync(excelPath)) {
      console.log('Excel file not found:', excelPath);
      process.exit(1);
    }
    
    // Read Excel file
    const workbook = xlsx.readFile(excelPath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const listings = xlsx.utils.sheet_to_json(worksheet);
    
    console.log(`Found ${listings.length} listings in Excel file`);
    
    // Get image folders
    const imageFolders = getImageFolders();
    const totalImageFolders = Object.values(imageFolders).reduce((acc, arr) => acc + arr.length, 0);
    console.log(`Found ${totalImageFolders} unit folders with images`);
    console.log('Locations with images:', Object.keys(imageFolders).join(', '));
    
    // Get or create a default owner
    const User = require('../models/User');
    let defaultOwner = await User.findOne({ role: 'owner' });
    
    if (!defaultOwner) {
      defaultOwner = await User.findOne({ role: 'admin' });
    }
    
    if (!defaultOwner) {
      defaultOwner = await User.findOne();
    }
    
    if (!defaultOwner) {
      defaultOwner = await User.create({
        name: 'PROSMART Admin',
        email: 'admin@prosmart.com',
        password: 'admin123',
        phone: '1234567890',
        role: 'admin'
      });
      console.log('Created default admin user');
    } else {
      console.log('Using existing user:', defaultOwner.name, '-', defaultOwner.role);
    }
    
    let imported = 0;
    let updated = 0;
    let skipped = 0;
    let withImages = 0;
    
    // Process each listing
    for (const item of listings) {
      // Map Excel columns correctly
      const locationRaw = item['LOCATION'] || '';
      const condoName = item['CONDO NAME'] || '';
      const tower = item['TOWER/BUILDING'] || '';
      const unitNo = item['UNIT NO.'] || '';
      const typeRaw = item['TYPE'] || 'Studio';
      const size = item['SIZE'] || 0;
      const price = parseFloat(item['PRICE'] || 0);
      const statusRaw = item['STATUS'] || 'Available';
      
      // Skip if no condo name
      if (!condoName) {
        skipped++;
        continue;
      }
      
      // Create title
      const title = unitNo ? `${condoName} - Unit ${unitNo}` : condoName;
      
      // Standardize location
      let location = 'Makati';
      const locUpper = locationRaw.toUpperCase();
      if (locUpper.includes('PARANAQUE') || locUpper.includes('PARAÑAQUE')) {
        location = 'Paranaque';
      } else if (locUpper.includes('MAKATI')) {
        location = 'Makati';
      } else if (locUpper.includes('PASAY')) {
        location = 'Pasay';
      } else if (locUpper.includes('TAGUIG') || locUpper.includes('BGC')) {
        location = 'Taguig';
      } else if (locUpper.includes('MANDALUYONG')) {
        location = 'Mandaluyong';
      } else if (locUpper.includes('ORTIGAS')) {
        location = 'Ortigas';
      }
      
      // Determine unit type
      let type = 'Studio';
      const typeLower = String(typeRaw).toLowerCase();
      if (typeLower.includes('1br') || typeLower.includes('1 br') || typeLower.includes('1br')) type = '1BR';
      else if (typeLower.includes('2br') || typeLower.includes('2 br') || typeLower.includes('2br')) type = '2BR';
      else if (typeLower.includes('3br') || typeLower.includes('3 br') || typeLower.includes('3br')) type = '3BR';
      else if (typeLower.includes('4br') || typeLower.includes('4 br') || typeLower.includes('4br')) type = '4BR+';
      else if (typeLower.includes('penthouse')) type = 'Penthouse';
      else if (typeLower.includes('bedspace') || typeLower.includes('bed')) type = 'Bedspace';
      else if (typeLower.includes('studio')) type = 'Studio';
      
      // Extract bedrooms
      let bedrooms = 1;
      if (type === '1BR') bedrooms = 1;
      else if (type === '2BR') bedrooms = 2;
      else if (type === '3BR') bedrooms = 3;
      else if (type === '4BR+') bedrooms = 4;
      
      // Determine availability
      const statusLower = String(statusRaw).toLowerCase();
      let availability = 'available';
      if (statusLower.includes('rented') || statusLower.includes('occupied')) availability = 'booked';
      else if (statusLower.includes('unavailable') || statusLower.includes('maintenance')) availability = 'unavailable';
      
      // Find matching images
      const images = findMatchingImages(condoName, location, tower, imageFolders);
      
      if (images.length > 0) {
        withImages++;
      }
      
      // Create description
      const description = `${type} unit at ${tower || condoName}. ${size} sqm floor area. ${statusRaw === 'Available' ? 'Ready for move-in.' : statusRaw}`;
      
      // Check for existing listing
      let existingListing = await Listing.findOne({
        title: { $regex: new RegExp(`^${escapeRegExp(title)}$`, 'i') }
      });
      
      const listingData = {
        owner: defaultOwner._id,
        title,
        location,
        area: String(size),
        price,
        type,
        bedrooms,
        bathrooms: bedrooms,
        description,
        features: [],
        images,
        status: 'approved',
        availability,
        building: tower || condoName,
        unitNumber: String(unitNo),
        furnishing: 'Fully Furnished'
      };
      
      if (existingListing) {
        // Update existing - preserve images if no new ones found
        if (images.length > 0) {
          listingData.images = images;
        } else if (existingListing.images && existingListing.images.length > 0) {
          listingData.images = existingListing.images;
        }
        
        await Listing.findByIdAndUpdate(existingListing._id, listingData);
        updated++;
      } else {
        await Listing.create(listingData);
        imported++;
      }
    }
    
    console.log('\n=== Import Summary ===');
    console.log(`New listings imported: ${imported}`);
    console.log(`Existing listings updated: ${updated}`);
    console.log(`Skipped (no title): ${skipped}`);
    console.log(`Listings with images: ${withImages}`);
    console.log('======================\n');
    
    // Display sample listings
    const sampleListings = await Listing.find().limit(10).select('title location price area images');
    console.log('Sample listings:');
    sampleListings.forEach(l => {
      console.log(`- ${l.title}`);
      console.log(`  Location: ${l.location} | Price: ₱${l.price.toLocaleString()}/month | Size: ${l.area} sqm`);
      console.log(`  Images: ${l.images.length}`);
      console.log('');
    });
    
    // Show statistics
    const totalListings = await Listing.countDocuments();
    const withImagesCount = await Listing.countDocuments({ images: { $exists: true, $ne: [] } });
    console.log(`\n=== Database Statistics ===`);
    console.log(`Total listings: ${totalListings}`);
    console.log(`With images: ${withImagesCount}`);
    console.log(`Coverage: ${totalListings > 0 ? ((withImagesCount / totalListings) * 100).toFixed(1) : 0}%`);
    console.log('=========================\n');
    
    process.exit(0);
  } catch (error) {
    console.error('Import Error:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
};

// Run import
importListings();

