import admin from "firebase-admin";
import fs from "fs";
import path from "path";

// Initialize Firebase Admin SDK from local serviceAccountKey.json only
if (!admin.apps.length) {
  const localPath = path.join(__dirname, "../../serviceAccountKey.json");
  const raw = fs.readFileSync(localPath, "utf8");
  const svc = JSON.parse(raw);
  const credential = admin.credential.cert(svc as admin.ServiceAccount);

  admin.initializeApp({
    credential,
  });
}

export const firebaseAdminAuth = admin.auth();
