import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import usersCollection from "./data-base/collections/user.js";
import { ObjectId } from "mongodb";
import cors from 'cors'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set('view engine', 'ejs');

// parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// adding cors
app.use(cors())

// serve form
app.get("/", (req, res) => {
  res.sendFile(`${__dirname}/views/users-form.html`);
});

// handle form submission
app.post("/user", async (req, res) => {
  try {
    const collection = await usersCollection();
    const userData = req.body;

    console.log("Form submitted:", userData);

    await collection.insertOne(userData);

    // redirect to list of users after save
    res.redirect("/users");
    
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving user");
  }
});

// GET all users and show them
app.get("/users", async (req, res) => {
  try {
    const collection = await usersCollection();
    const users = await collection.find().toArray();

    // render profile page using EJS
    res.send(users);
    // res.render("profile", { users });

  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading users");
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const collection = await usersCollection();

    await collection.deleteOne({ _id: new ObjectId(id) });

    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
});

app.listen(5500, () => {
  console.log("Server running on http://localhost:5500");
});
