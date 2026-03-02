const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const Trip = require("./trips");

const dbURI = "mongodb://127.0.0.1:27017/travlr";

async function seed() {
  try {
    await mongoose.connect(dbURI);

    const tripsPath = path.join(__dirname, "../../trips.json");
    const tripsData = fs.readFileSync(tripsPath, "utf-8");
    const trips = JSON.parse(tripsData);

    await Trip.deleteMany({});
    await Trip.insertMany(trips);

    console.log(`Seeded ${trips.length} trips`);
  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

seed();