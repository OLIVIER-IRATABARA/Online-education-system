const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const app = express()
app.use(cors())
app.use(express.json())
mongoose.connect("mongodb://127.0.0.1:27017/celine")
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.log(err))
const UserSchema = new mongoose.Schema({
    name: String,
})
const user = mongoose.model("user", UserSchema)
app.post("/register", async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).json({ message: "Name is required" });

        const newUser = new user({ name });
        const result = await newUser.save();
        res.status(201).json(result); // Use .json() and 201 Created status
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});


app.listen(5000, () => {
    console.log("Server is running on port 5000")
})