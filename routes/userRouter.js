const express = require('express');
const router = express.Router();

// Sample user data
const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '555-0101' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '555-0102' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '555-0103' },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', phone: '555-0104' }
];

// Get all users
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: users,
    count: users.length
  });
});

// Get user by ID
router.get('/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    data: user
  });
});

// Create a new user
router.post('/', (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and phone are required'
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    phone
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser
  });
});

// Update user by ID
router.put('/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  const { name, email, phone } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  if (phone) user.phone = phone;

  res.json({
    success: true,
    message: 'User updated successfully',
    data: user
  });
});

// Delete user by ID
router.delete('/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  const deletedUser = users.splice(userIndex, 1);

  res.json({
    success: true,
    message: 'User deleted successfully',
    data: deletedUser[0]
  });
});

module.exports = router;
