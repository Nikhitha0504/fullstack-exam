const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Invalid input" });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;

    data.forEach(item => {
      if (/^\d+$/.test(item)) { // numbers
        let num = parseInt(item);
        sum += num;
        if (num % 2 === 0) {
          even_numbers.push(item);
        } else {
          odd_numbers.push(item);
        }
      } else if (/^[a-zA-Z]+$/.test(item)) { // alphabets
        alphabets.push(item.toUpperCase());
      } else { // special chars
        special_characters.push(item);
      }
    });

    // Concat string (reverse + alternating caps)
    let lettersOnly = data.filter(x => /^[a-zA-Z]+$/.test(x));
    let reversed = lettersOnly.reverse().join("");
    let concat_string = "";
    for (let i = 0; i < reversed.length; i++) {
      concat_string += (i % 2 === 0) ? reversed[i].toUpperCase() : reversed[i].toLowerCase();
    }

    res.json({
      is_success: true,
      user_id: "yourname_ddmmyyyy",   // 👉 replace with your name + DOB
      email: "youremail@example.com", // 👉 replace with your email
      roll_number: "YOURROLLNO",      // 👉 replace with your roll number
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });
  } catch (error) {
    res.status(500).json({ is_success: false, message: error.message });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
