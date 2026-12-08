// Firebase Web App configuration for project: oom-aat
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAejHYEjwz1YTBTLX44mXtNQKtk3stZc84",
  authDomain: "oom-aat.firebaseapp.com",
  projectId: "oom-aat",
  storageBucket: "oom-aat.firebasestorage.app",
  messagingSenderId: "855158997983",
  appId: "1:855158997983:web:e59a23369aa4fdf4a87a6a",
  measurementId: "G-HLKX3TZW9Q"
};

window.isFirebaseConfigured = function () {
  const cfg = window.FIREBASE_CONFIG;
  return Boolean(
    cfg &&
      cfg.apiKey &&
      cfg.apiKey !== "YOUR_API_KEY" &&
      cfg.projectId &&
      cfg.projectId !== "YOUR_PROJECT_ID"
  );
};
