import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/addSchool", async (req, res) => {
    console.log("data added to DB", req.body);
  try {
    const { name, address, latitude, longitude } = req.body;

    if (!name || !address || latitude == null || longitude == null) {
      return res.status(400).json({ error: "All fields required" });
    }

    const query =
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";

    await db.execute(query, [name, address, latitude, longitude]);

    res.json({ message: "School added" });
    

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

 // distance

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;

  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};


app.get("/listSchools", async (req, res) => {
     console.log("data comes from DB Sucessfully")
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: "Latitude & Longitude required" });
    }

    const [schools] = await db.execute("SELECT * FROM schools");

    const sorted = schools
      .map((s) => ({
        ...s,
        distance: calculateDistance(
          parseFloat(lat),
          parseFloat(lng),
          s.latitude,
          s.longitude
        )
      }))
      .sort((a, b) => a.distance - b.distance);

    res.json(sorted);
  

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT, () => {
  console.log("Server running roy....");
});