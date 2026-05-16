const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

const registrationData = {
  email: "lakshmi.prasanna2022@vitstudent.ac.in",
  name: "Chinthala Lakshmi Prasanna",
  mobileNo: "8309903130",
  githubUsername: "VVPRASANNA1002",
  rollNo: "22mic0089",
  accessCode: "SfFuWg",
};

const clientData = {
  clientID: "83d32916-8915-4d21-b6ad-bf3abcaad09e",
  clientSecret: "aYfAJgXHYMfnJEFV",
};

app.get("/register", async (req, res) => {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/register",
      registrationData
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      error: error.response?.data || error.message,
    });
  }
});

app.get("/auth", async (req, res) => {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/auth",
      {
        ...registrationData,
        ...clientData,
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      error: error.response?.data || error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});