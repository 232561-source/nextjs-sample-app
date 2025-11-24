// server.js
const express = require("express");
const admin = require("firebase-admin");
const cors = require("cors");
const path = require("path");

// Use your Firebase Admin service account key
const serviceAccount = require(path.join(
  __dirname,
  "mytravelblog-ae2da-firebase-adminsdk-fbsvc-44b4c5737e.json"
));

const app = express();
app.use(express.json());
app.use(cors({ origin: ["http://localhost:3000", "http://localhost:3001"] })); // Next.js runs on 3000 or 3001

// Initialize Firebase Admin
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://mytravelblog-ae2da-default-rtdb.firebaseio.com",
  });
}

const db = admin.database();

// -----------------------------
// Get FAQs
// -----------------------------
app.get("/api/get-faqs", async (req, res) => {
  try {
    const snapshot = await db.ref("faqs").once("value");
    const faqsData = snapshot.val() || [];

    // Convert object to array if needed
    const faqs = Array.isArray(faqsData) ? faqsData : Object.values(faqsData);

    res.json(faqs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// -----------------------------
// Save chat history
// -----------------------------
app.post("/api/save-chat", async (req, res) => {
  try {
    const { question, answer, userId } = req.body;
    const chatRef = db.ref("chat_history").push();
    await chatRef.set({
      userId: userId || "anonymous",
      question,
      answer,
      timestamp: Date.now(),
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// -----------------------------
// Start Server
// -----------------------------
app.listen(5000, () => console.log("Server running on port 5000"));
