const admin = require("firebase-admin");
const path = require("path");

// Service account for FAQs
const serviceAccount = require(path.join(__dirname, "mytravelblog-ae2da-firebase-adminsdk-fbsvc-44b4c5737e.json"));

// JSON with FAQs
const faqData = require(path.join(__dirname, "faqs.json"));

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://mytravelblog-ae2da-default-rtdb.firebaseio.com"
});

const db = admin.database();

const pushFaqs = async () => {
  try {
    await db.ref("faqs").set(faqData.faqs);
    console.log("FAQs pushed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Error pushing FAQs:", err);
    process.exit(1);
  }
};

pushFaqs();
