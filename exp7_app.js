const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

mongoose.connect("mongodb+srv://akhilg24csd_db_user:lZZaRRi98wGzQ0YM@cluster0.ppak6fi.mongodb.net/myDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const userSchema = new mongoose.Schema({
  name: String,
  mobile: { type: String, unique: true },
  email: String,
  gender: String,
  address: String
});  

const User = mongoose.model("User", userSchema);

app.get("/", (req, res) => {
  res.send(`
    <center>
      <h1> Cultural Event Registration </h1>
      <hr width="50%">

      <table cellpadding="10">
        <form action="/add">
          <tr>
            <td>Name:</td>
            <td><input type="text" name="name" required></td>
          </tr>

          <tr>
            <td>Mobile:</td>
            <td><input type="text" name="mobile" required></td>
          </tr>

          <tr>
            <td>Email:</td>
            <td><input type="email" name="email" required></td>
          </tr>

          <tr>
            <td>Gender:</td>
            <td>
              <input type="radio" name="gender" value="Male" required> Male
              <input type="radio" name="gender" value="Female"> Female
            </td>
          </tr>

          <tr>
            <td>Address:</td>
            <td><textarea name="address" rows="3" cols="20" required></textarea></td>
          </tr>

          <tr>
            <td colspan="2" align="center">
              <button type="submit">Register</button>
            </td>
          </tr>
        </form>
      </table>

      <br>
      <a href="/view"><button>View Participants</button></a>
    </center>
  `);
});

app.get("/add", async (req, res) => {
  try {
    await User.create(req.query);

    res.send(` 
      <center>
        <h2> Registered Successfully</h2>
        <a href="/">Go Back</a>
      </center>
    `);

    
  } catch (err) {
    res.send(`
      <center>
        <h2> Mobile Number Already Exists</h2>
        <a href="/">Try Again</a>
      </center>
    `);
  }
});

app.get("/view", async (req, res) => {
  const data = await User.find();

  let output = `
  <center>
    <h1> Participants List</h1>
    <hr>

    <table border="1" cellpadding="8">
      <tr>
        <th>Name</th>
        <th>Mobile</th>
        <th>Email</th>
        <th>Gender</th>
        <th>Address</th>
        <th>Action</th>
      </tr>
  `;

  data.forEach((u) => {
    output += `
      <tr>
        <td>${u.name}</td>
        <td>${u.mobile}</td>
        <td>${u.email}</td>
        <td>${u.gender}</td>
        <td>${u.address}</td>
        <td>
          <a href="/edit/${u._id}">Edit</a> |
          <a href="/delete/${u._id}">Delete</a>
        </td>
      </tr>
    `;
  });

  output += `
    </table>

    <br>
    <a href="/">⬅ Back</a>
  </center>
  `;

  res.send(output);
});

app.get("/edit/:id", async (req, res) => {
  const u = await User.findById(req.params.id);

  res.send(`
    <center>
      <h1> Update Details</h1>
      <hr>

      <form action="/update/${u._id}">
        <table cellpadding="10">

          <tr>
            <td>Email:</td>
            <td><input type="email" name="email" value="${u.email}" required></td>
          </tr>

          <tr>
            <td>Address:</td>
            <td><textarea name="address" required>${u.address}</textarea></td>
          </tr>

          <tr>
            <td colspan="2" align="center">
              <button type="submit">Update</button>
            </td>
          </tr>

        </table>
      </form>

      <br>
      <a href="/view">⬅ Back</a>
    </center>
  `);
});

app.get("/update/:id", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, {
    email: req.query.email,
    address: req.query.address
  });

  res.send(`
    <center>
      <h2> Updated Successfully</h2>
      <a href="/view">Go Back</a>
    </center>
  `);
});

app.get("/delete/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);

  res.send(`
    <center>
      <h2> Deleted Successfully</h2>
      <a href="/view">Go Back</a>
    </center>
  `);
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:3000");
});