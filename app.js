const express = require('express');
const userRouter = require('./routes/userRouter');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', userRouter);

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to User API' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
