#include <ESP8266WiFi.h>

#include <Firebase_ESP_Client.h>

#include <DHT.h>

/* =====================================
   WIFI CONFIG
===================================== */

#define WIFI_SSID "Sankhyan"

#define WIFI_PASSWORD "12345678"

/* =====================================
   FIREBASE CONFIG
===================================== */

#define API_KEY "AIzaSyA5ktNeZ0mzEfhqxVyGa-zkHT_BRDAA0jE"

#define DATABASE_URL "https://smartwaste-93325-default-rtdb.firebaseio.com/"

#define USER_EMAIL "aryanchandel1124@gmail.com"

#define USER_PASSWORD "123456789@"

/* =====================================
   FIREBASE OBJECTS
===================================== */

FirebaseData fbdo;

FirebaseAuth auth;

FirebaseConfig config;

/* =====================================
   SENSOR PINS
===================================== */

/* ULTRASONIC */

#define TRIG D5

#define ECHO D6

/* MQ135 */

#define MQ135 A0

/* DHT11 */

#define DHTPIN D4

#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);

/* IR SENSOR */

#define IR_SENSOR D7

/* =====================================
   BIN CONFIG
===================================== */

#define BIN_HEIGHT 30

/* =====================================
   SETTINGS
===================================== */

int binThreshold = 75;

int gasThreshold = 300;

/* =====================================
   WIFI CONNECT
===================================== */

void connectWiFi(){

  WiFi.mode(WIFI_STA);

  WiFi.begin(
    WIFI_SSID,
    WIFI_PASSWORD
  );

  Serial.print(
    "Connecting WiFi"
  );

  int retry = 0;

  while(
    WiFi.status() != WL_CONNECTED
  ){

    delay(500);

    Serial.print(".");

    retry++;

    if(retry > 25){

      Serial.println();

      Serial.println(
        "Restarting ESP..."
      );

      ESP.restart();

    }

  }

  Serial.println();

  Serial.println(
    "WiFi Connected!"
  );

  Serial.print(
    "IP Address: "
  );

  Serial.println(
    WiFi.localIP()
  );

}

/* =====================================
   FIREBASE INIT
===================================== */

void initFirebase(){

  config.api_key =
  API_KEY;

  config.database_url =
  DATABASE_URL;

  auth.user.email =
  USER_EMAIL;

  auth.user.password =
  USER_PASSWORD;

  Firebase.begin(
    &config,
    &auth
  );

  Firebase.reconnectWiFi(true);

  Serial.println(
    "Firebase Connected!"
  );

}

/* =====================================
   ULTRASONIC READ
===================================== */

float getDistance(){

  float total = 0;

  int validReadings = 0;

  for(int i=0;i<3;i++){

    digitalWrite(TRIG, LOW);

    delayMicroseconds(2);

    digitalWrite(TRIG, HIGH);

    delayMicroseconds(10);

    digitalWrite(TRIG, LOW);

    long duration =
    pulseIn(
      ECHO,
      HIGH,
      30000
    );

    if(duration > 0){

      float distance =
      duration * 0.034 / 2;

      if(
        distance > 2 &&
        distance < 400
      ){

        total += distance;

        validReadings++;

      }

    }

    delay(20);

  }

  if(validReadings == 0){

    return BIN_HEIGHT;

  }

  return total / validReadings;

}

/* =====================================
   ALERT FLAGS
===================================== */

bool overflowAlertSent = false;

bool gasAlertSent = false;

/* =====================================
   SETUP
===================================== */

void setup(){

  Serial.begin(115200);

  Serial.println();

  Serial.println(
    "SMART BIN STARTING..."
  );

  pinMode(TRIG, OUTPUT);

  pinMode(ECHO, INPUT);

  pinMode(IR_SENSOR, INPUT);

  digitalWrite(TRIG, LOW);

  dht.begin();

  connectWiFi();

  WiFi.setSleepMode(
    WIFI_NONE_SLEEP
  );

  initFirebase();

  Serial.println(
    "System Ready!"
  );

}

/* =====================================
   LOOP
===================================== */

void loop(){

  /* WIFI RECONNECT */

  if(
    WiFi.status() != WL_CONNECTED
  ){

    connectWiFi();

  }

  /* =====================================
     ULTRASONIC
  ===================================== */

  float distance =
  getDistance();

  float binLevel =
  ((BIN_HEIGHT - distance)
  / BIN_HEIGHT) * 100;

  binLevel =
  constrain(
    binLevel,
    0,
    100
  );

  /* =====================================
     BIN STATUS
  ===================================== */

  String binStatus;

  if(binLevel >= 85){

    binStatus =
    "Critical";

  }

  else if(binLevel >= 60){

    binStatus =
    "Medium";

  }

  else{

    binStatus =
    "Normal";

  }

  /* =====================================
     MQ135
  ===================================== */

  int gasLevel =
  analogRead(MQ135);

  /* =====================================
     DHT11
  ===================================== */

  float temperature =
  dht.readTemperature();

  float humidity =
  dht.readHumidity();

  if(isnan(temperature)){

    temperature = 0;

  }

  if(isnan(humidity)){

    humidity = 0;

  }

  /* =====================================
     IR SENSOR
  ===================================== */

  bool objectDetected =
  digitalRead(IR_SENSOR) == LOW;

  String objectStatus;

  if(objectDetected){

    objectStatus =
    "Object Detected";

  }

  else{

    objectStatus =
    "No Object";

  }

  /* =====================================
   ALERT SYSTEM
===================================== */

String alert =
"System Normal";

/* OVERFLOW ALERT */

if(
  binLevel >= 85 &&
  !overflowAlertSent
){

  Firebase.RTDB.setString(
    &fbdo,
    "/alerts/currentAlert",
    "Bin Overflow Detected"
  );

  Firebase.RTDB.setBool(
    &fbdo,
    "/alerts/active",
    true
  );

  overflowAlertSent = true;

  alert =
  "Overflow Detected";

}

/* GAS ALERT */

if(
  gasLevel >= gasThreshold &&
  !gasAlertSent
){

  Firebase.RTDB.setString(
    &fbdo,
    "/alerts/currentAlert",
    "Gas Leakage Warning"
  );

  Firebase.RTDB.setBool(
    &fbdo,
    "/alerts/active",
    true
  );

  gasAlertSent = true;

  alert =
  "Gas Leakage Warning";

}

/* RESET FLAGS */

if(binLevel < 70){

  overflowAlertSent = false;

}

if(gasLevel < gasThreshold){

  gasAlertSent = false;

}
  /* =====================================
     FIREBASE UPLOAD
  ===================================== */

  Firebase.RTDB.setFloat(
    &fbdo,
    "/smartbin/liveBin/level",
    binLevel
  );

  Firebase.RTDB.setString(
    &fbdo,
    "/smartbin/liveBin/status",
    binStatus
  );

  Firebase.RTDB.setInt(
    &fbdo,
    "/smartbin/gasLevel",
    gasLevel
  );

  Firebase.RTDB.setFloat(
    &fbdo,
    "/smartbin/temperature",
    temperature
  );

  Firebase.RTDB.setFloat(
    &fbdo,
    "/smartbin/humidity",
    humidity
  );

  Firebase.RTDB.setBool(
    &fbdo,
    "/smartbin/objectDetected",
    objectDetected
  );

  Firebase.RTDB.setString(
    &fbdo,
    "/smartbin/objectStatus",
    objectStatus
  );

  Firebase.RTDB.setString(
    &fbdo,
    "/smartbin/alert",
    alert
  );

  /* =====================================
     DEBUG SERIAL
  ===================================== */

  Serial.println();

  Serial.println(
    "========== SMART BIN =========="
  );

  Serial.print(
    "Distance: "
  );

  Serial.print(distance);

  Serial.println(" cm");

  Serial.print(
    "Bin Level: "
  );

  Serial.print(binLevel);

  Serial.println("%");

  Serial.print(
    "Bin Status: "
  );

  Serial.println(binStatus);

  Serial.print(
    "Gas Level: "
  );

  Serial.println(gasLevel);

  Serial.print(
    "Temperature: "
  );

  Serial.print(temperature);

  Serial.println(" C");

  Serial.print(
    "Humidity: "
  );

  Serial.print(humidity);

  Serial.println("%");

  Serial.print(
    "Object Status: "
  );

  Serial.println(objectStatus);

  Serial.print(
    "Alert: "
  );

  Serial.println(alert);

  Serial.println();

  if(fbdo.httpCode() == 200){

    Serial.println(
      "Firebase Upload Success!"
    );

  }

  else{

    Serial.println(
      fbdo.errorReason()
    );

  }

  Serial.println(
    "================================"
  );

  delay(1200);

}