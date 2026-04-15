#!/usr/bin/env node

/**
 * MongoDB Atlas Setup Helper
 * This script helps you verify your MongoDB Atlas connection
 */

const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
    console.log('🔍 Testing MongoDB Atlas Connection...\n');
    
    try {
        // Check if environment variables are set
        if (!process.env.MONGODB_URI) {
            console.error('❌ MONGODB_URI not found in environment variables');
            console.log('Please update your .env file with your MongoDB Atlas connection string');
            process.exit(1);
        }

        console.log('📡 Connecting to MongoDB Atlas...');
        console.log(`🔗 Connection: ${process.env.MONGODB_URI.replace(/:([^:@]+)@/, ':***@')}\n`);

        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log('✅ Successfully connected to MongoDB Atlas!');
        
        // Test database operations
        const db = mongoose.connection.db;
        const collections = await db.listCollections().toArray();
        
        console.log(`📊 Database: ${db.databaseName}`);
        console.log(`📁 Collections: ${collections.length}`);
        
        if (collections.length > 0) {
            console.log('📋 Existing collections:');
            collections.forEach(collection => {
                console.log(`   - ${collection.name}`);
            });
        } else {
            console.log('📋 No collections found. Ready to seed data!');
        }

        await mongoose.disconnect();
        console.log('\n🎉 Connection test completed successfully!');
        console.log('💡 Next step: Run "node backend/seeder.js" to populate the database');

    } catch (error) {
        console.error('❌ Connection failed:', error.message);
        
        if (error.message.includes('Authentication failed')) {
            console.log('\n🔧 Troubleshooting:');
            console.log('1. Check your username and password in the connection string');
            console.log('2. Ensure the database user has proper permissions');
            console.log('3. Verify your MongoDB Atlas cluster is running');
        } else if (error.message.includes('IP')) {
            console.log('\n🔧 Troubleshooting:');
            console.log('1. Add your IP to MongoDB Atlas Network Access');
            console.log('2. Or use "Allow Access from Anywhere" (0.0.0.0/0)');
        } else if (error.message.includes('ENOTFOUND')) {
            console.log('\n🔧 Troubleshooting:');
            console.log('1. Check your internet connection');
            console.log('2. Verify the cluster name in your connection string');
            console.log('3. Ensure MongoDB Atlas cluster is created and running');
        }
        
        process.exit(1);
    }
}

if (require.main === module) {
    testConnection();
}

module.exports = testConnection;
