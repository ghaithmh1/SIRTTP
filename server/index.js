const express = require('express');
const mongoose = require('mongoose');
const app = express();
const cors = require('cors');
require('dotenv').config();


// Middleware to parse JSON bodies
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error(err));

// Import car routes
const carRoutes = require('./routes/carRoutes'); 
// Import Article routes
const articleRoutes = require('./routes/articleRoutes'); 



// Use car routes with base path
app.use('/api/cars', carRoutes);
// Use car routes with base path
app.use('/api/articles', articleRoutes);



// Basic route for testing   
app.get('/', (req, res) => {
  res.send('Car Management API is running');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});



// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


