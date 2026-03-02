const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const router = express.Router();

const adminUser = {
  username: "admin",
  password: bcrypt.hashSync("password123", 8)
};

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username !== adminUser.username) {
    return res.status(401).json({ message: "Invalid username" });
  }

  const passwordIsValid = bcrypt.compareSync(password, adminUser.password);

  if (!passwordIsValid) {
    return res.status(401).json({ message: "Invalid password" });
  }

  const token = jwt.sign(
    { id: 1, username: adminUser.username },
    "supersecretkey",
    { expiresIn: 86400 }
  );

  res.status(200).json({
    auth: true,
    token: token
  });
});

module.exports = router;