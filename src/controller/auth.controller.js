const fs = require("fs/promises");
const path = require("path");

// read users from file
async function readUsers() {
  const filePath = path.join(process.cwd(), "db", "users.json");
  const data = await fs.readFile(filePath, "utf-8");
  return JSON.parse(data);
}

// write users to file
async function writeUsers(users) {
  const filePath = path.join(process.cwd(), "db", "users.json");
  await fs.writeFile(filePath, JSON.stringify(users, null, 4));
}

// REGISTER
exports.register = async (req, res) => {
  try {
    const { firstname, lastname, username, email, password } = req.body;

    if (!firstname || !lastname || !username || !email || !password) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    let users = await readUsers();

    const isExist = users.find(u => u.email === email);
    if (isExist) {
      return res.status(400).json({ message: "Email already exists!" });
    }

    const newUser = {
      id: users.length ? users.at(-1).id + 1 : 1,
      firstname,
      lastname,
      username,
      email,
      password
    };

    users.push(newUser);
    await writeUsers(users);

    res.status(201).json({
      message: "User registered successfully!",
      user: newUser
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required!" });
    }

    const users = await readUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password!" });
    }

    res.json({
      message: `Welcome back, ${user.username}!`,
      user
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
