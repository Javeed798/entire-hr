#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Better Auth with Prisma and PostgreSQL...\n');

// Check if .env file exists
const envPath = path.join(process.cwd(), '.env');
const envExamplePath = path.join(process.cwd(), 'env.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    console.log('📋 Creating .env file from env.example...');
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ .env file created! Please update the values in .env\n');
  } else {
    console.log('❌ No env.example file found. Please create a .env file manually.\n');
  }
} else {
  console.log('✅ .env file already exists\n');
}

// Generate Prisma client
console.log('🔧 Generating Prisma client...');
try {
  execSync('npx prisma generate', { stdio: 'inherit' });
  console.log('✅ Prisma client generated successfully\n');
} catch (error) {
  console.log('❌ Failed to generate Prisma client:', error.message);
  process.exit(1);
}

// Run database migration
console.log('🗄️  Running database migration...');
try {
  execSync('npx prisma migrate dev --name init', { stdio: 'inherit' });
  console.log('✅ Database migration completed successfully\n');
} catch (error) {
  console.log('❌ Failed to run database migration:', error.message);
  console.log('Please make sure your DATABASE_URL is correct in .env\n');
  process.exit(1);
}

console.log('🎉 Setup completed successfully!');
console.log('\nNext steps:');
console.log('1. Update your .env file with the correct database URL and OAuth credentials');
console.log('2. Start your development server: npm run dev');
console.log('3. Visit http://localhost:3000 to test the authentication\n');
