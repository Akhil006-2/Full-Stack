const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/"); 
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
        const file_name = uniqueSuffix + path.extname(file.originalname);
        cb(null, file_name);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, 
});

app.get("/", (req, res) => {
    res.send(`
        <h2>File Upload</h2>
        <form action="/upload" method="POST" enctype="multipart/form-data">
            <input type="file" name="myFile" required />
            <button type="submit">Upload</button>
        </form>
    `);
});


app.post("/upload", upload.single("myFile"), (req, res) => {
    try {
        res.send("File uploaded successfully!");
    } catch (error) {
        res.status(400).send("Error uploading file");
    }
});


app.listen(3000, () => {
    console.log(`Server running on http://localhost:3000`);
});