import { initializeApp }
from "firebase/app";

import {
  getDatabase
}
from "firebase/database";

const firebaseConfig = {

  apiKey: "demo",

  authDomain:
  "smartwaste-93325.firebaseapp.com",

  databaseURL:
  "https://smartwaste-93325-default-rtdb.firebaseio.com",

  projectId:
  "smartwaste-93325",

  storageBucket:
  "smartwaste-93325.appspot.com",

  messagingSenderId:
  "123456789",

  appId:
  "1:123456:web:123456"

};

const app =
initializeApp(firebaseConfig);

export const database =
getDatabase(app);