from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
from PIL import Image, ImageOps
import firebase_admin
from firebase_admin import credentials, db
from datetime import datetime
import io
# =========================================
# FIREBASE
# =========================================

cred = credentials.Certificate(
    "firebase_key.json"
)

firebase_admin.initialize_app(
    cred,
    {
        "databaseURL":
        "https://smartwaste-93325-default-rtdb.firebaseio.com/"
    }
)

# =========================================
# LOAD AI MODEL
# =========================================

model = tf.keras.models.load_model(
    "model/keras_model.h5",
    compile=False
)

# =========================================
# LOAD LABELS
# =========================================

with open(
    "model/labels.txt",
    "r"
) as file:

    class_names = [
        line.strip()
        for line in file.readlines()
    ]

print("AI Waste Model Loaded!")

# =========================================
# FLASK APP
# =========================================

app = Flask(__name__)

# =========================================
# HOME ROUTE
# =========================================

@app.route("/")

def home():

    return "Smart Waste AI Running!"

# =========================================
# PREDICTION ROUTE
# =========================================


@app.route('/predict', methods=['POST'])
def predict():

    try:

        # =========================
        # RECEIVE IMAGE FROM ESP32
        # =========================

        image_bytes = request.data

        image = Image.open(
            io.BytesIO(image_bytes)
        ).convert("RGB")

        # =========================
        # PREPROCESS IMAGE
        # =========================

        size = (224, 224)

        image = ImageOps.fit(
            image,
            size,
            Image.Resampling.LANCZOS
        )

        image_array = np.asarray(image)

        normalized_image_array = (
            image_array.astype(np.float32) / 127.5
        ) - 1

        data = np.ndarray(
            shape=(1, 224, 224, 3),
            dtype=np.float32
        )

        data[0] = normalized_image_array

        # =========================
        # AI PREDICTION
        # =========================

        prediction = model.predict(data)

        index = np.argmax(prediction)

        confidence = float(
            prediction[0][index]
        ) * 100

        detected_class = class_names[index]

        detected_class = detected_class.replace(
            "\n",
            ""
        )

        # =========================
        # ALERT LOGIC
        # =========================

        alert = "System Normal"

        if confidence < 60:
            alert = "Low Confidence"

        # =========================
        # FIREBASE UPDATE
        # =========================

        db.reference("smartbin").update({

            "prediction":
            detected_class,

            "confidence":
            round(confidence, 2),

            "alert":
            alert,

            "lastDetection":
            str(datetime.now())

        })

        # =========================
        # RESPONSE
        # =========================

        return jsonify({

            "prediction":
            detected_class,

            "confidence":
            round(confidence, 2),

            "alert":
            alert

        })

    except Exception as e:

        print("ERROR:", e)

        return jsonify({

            "error":
            str(e)

        })
# =========================================
# RUN SERVER
# =========================================

app.run(
    host="0.0.0.0",
    port=5000,
    debug=False
)