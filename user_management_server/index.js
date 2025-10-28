const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("User Management Server");
});

const users = [
  {
    id: 1,
    username: "Gerena Account",
    gmail: "gerenaacess@gmail.com",
  },
  {
    id: 2,
    username: "Michael Torres",
    gmail: "michael.torres@gmail.com",
  },
  {
    id: 3,
    username: "Ethan Patel",
    gmail: "ethan.patel@gmail.com",
  },
  {
    id: 4,
    username: "Olivia Martin",
    gmail: "olivia.martin@gmail.com",
  },
];

app.post("/users", (req, res) => {
  const newUser = req.body;
  newUser.id = users.length + 1;
  users.push(newUser);
  res.send(users);
});

app.get("/users", (req, res) => {
  res.send(users);
});

app.listen(port, () => {
  console.log(`Running on ${port}`);
});
