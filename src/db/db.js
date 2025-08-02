const mongoose = require("mongoose");

function connectToDB() {
    mongoose.connect("mongodb+srv://devidasarse01:gn49CQHbaixh8yWp@cluster0.epjek5o.mongodb.net/cohort", {
     
    })
    .then(() => {
        console.log("✅ Connected to MongoDB");
    })
    .catch((err) => {
        console.error("❌ Error connecting to MongoDB:", err.message);
    });
}

// ✅ Correct way to export
module.exports = connectToDB;
