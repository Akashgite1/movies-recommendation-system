// db.js - MongoDB connection and database utility functions

import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Database name constant
const dbName = "sample_db";

// Global connection variables
let client;  // MongoDB client instance
let db;      // Database instance

/**
 * Establishes a connection to MongoDB database
 * @returns {Promise<Db>} MongoDB database instance
 */
async function connectToMongo() {
    // Return existing connection if available
    if (db) return db;

    // Create new client and connect
    client = new MongoClient(process.env.DATABASE_URL)
    await client.connect();
    db = client.db(dbName);
    console.log("✅ MongoDB connected");
    return db;
}

/**
 * Retrieves the database connection instance, establishing a connection if one doesn't exist.
 * This function implements a lazy loading pattern for database connection.
 * 
 * @returns {Promise<Db>} MongoDB database instance
 */
async function getDB() {
    if (!db) {
        await connectToMongo();
    }
    return db;
}

/**
 * Gets a specific collection from the database
 * @param {string} collectionName - Name of the collection to retrieve
 * @returns {Promise<Collection>} MongoDB collection instance
 */
async function getCollection(collectionName) {
    const database = await getDB();
    return database.collection(collectionName);
}

/**
 * Closes the MongoDB connection
 * @returns {Promise<void>}
 */
async function closeConn() {
    await client.close();
}

// Initialize database connection on module load
connectToMongo()   

// Export database utility functions
export {
    connectToMongo,
    getDB,
    getCollection,
    closeConn
};