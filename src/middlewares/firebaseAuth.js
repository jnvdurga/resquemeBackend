import admin from "../firebase.js";

export const verifyFirebaseToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Firebase ID token missing" });
    }

    // Verify token using Firebase Admin SDK
    const decoded = await admin.auth().verifyIdToken(token);

    req.firebaseUser = decoded; // attach verified firebase user
    next();
  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired Firebase token",
      error: error.message,
    });
  }
};
