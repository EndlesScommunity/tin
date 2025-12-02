// firebase.js
const admin = require("firebase-admin");
const serviceAccount = require("./movie-reservations-u-i-f77hst-firebase-adminsdk-fbsvc-38b7daba1c.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = db;
