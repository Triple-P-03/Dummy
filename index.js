// index.js (Corrected)

require('dotenv').config(); // <-- MOVED TO THE TOP
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
// const PORT = process.env.PORT || 3000;
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://<username>:<password>@cluster0.uy4kiuk.mongodb.net/";
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// This will now correctly find your MONGO  DB_URI from the .env file
const mongoURI = process.env.MONGODB_URI;

// Add a check to ensure the URI is not undefined
if (!mongoURI) {
    console.error('ERROR: MONGODB_URI is not defined in your .env file');
    process.exit(1); // Exit the application if the DB connection string is missing
}

mongoose.connect(mongoURI)
    .then(() => console.log('Successfully connected to MongoDB!'))
    .catch(err => console.error('Error connecting to MongoDB:', err));

const orderSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    isParcel: { type: Boolean, default: false },
    paymentMethod: { type: String, required: true },
    totalPrice: { type: Number, required: true },
    items: { type: Map, of: Number },
    orderDate: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

app.post('/submit-order', async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        const savedOrder = await newOrder.save();

        console.log('--- Order successfully saved to database ---');
        console.log(savedOrder);
        console.log('-------------------------------------------\n');

        res.status(200).json({ message: 'Order received and saved successfully! Thank you.' });

    } catch (error) {
        console.error('Error saving order to database:', error);
        res.status(500).json({ message: 'Failed to save the order. Please try again.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});