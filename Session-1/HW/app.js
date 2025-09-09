// mini-login-api.js

// 1. Import dependencies
const express = require("express");
const bodyParser = require("body-parser");

// 2. Create Express app
const app = express();
const PORT = 3000;

// 3. Middleware to parse JSON
app.use(bodyParser.json());

// 4. Dummy user data (in real apps, use a database)
const users = [
  { username: "admin", password: "12345" },
  { username: "user", password: "password" },
];

// 5. Login endpoint
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    res.json({ success: true, message: "Login successful!" });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

// 6. Start the server
app.listen(PORT, () => {
  console.log(`Mini login API is running at http://localhost:${PORT}`);
});

