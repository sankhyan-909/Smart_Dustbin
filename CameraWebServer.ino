#include "esp_camera.h"

#include <WiFi.h>

#include <HTTPClient.h>

#define CAMERA_MODEL_AI_THINKER

#include "camera_pins.h"

/* =====================================
   WIFI
===================================== */

const char* ssid =
"Sankhyan";

const char* password =
"12345678";

/* =====================================
   AI SERVER
===================================== */

/*
  IMPORTANT:
  CHANGE THIS TO YOUR LAPTOP IP
*/

String serverName =
"http://10.78.182.198:5000/predict";

/* =====================================
   IR SENSOR
===================================== */

#define IR_SENSOR_PIN 14

/* =====================================
   WIFI CONNECT
===================================== */

void connectWiFi(){

  WiFi.mode(WIFI_STA);

  WiFi.begin(
    ssid,
    password
  );

  Serial.print(
    "Connecting WiFi"
  );

  int timeout = 0;

  while(
    WiFi.status() != WL_CONNECTED
  ){

    delay(500);

    Serial.print(".");

    timeout++;

    if(timeout > 30){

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
   CAMERA INIT
===================================== */

bool initCamera(){

  camera_config_t config;

  config.ledc_channel =
    LEDC_CHANNEL_0;

  config.ledc_timer =
    LEDC_TIMER_0;

  config.pin_d0 = Y2_GPIO_NUM;
  config.pin_d1 = Y3_GPIO_NUM;
  config.pin_d2 = Y4_GPIO_NUM;
  config.pin_d3 = Y5_GPIO_NUM;
  config.pin_d4 = Y6_GPIO_NUM;
  config.pin_d5 = Y7_GPIO_NUM;
  config.pin_d6 = Y8_GPIO_NUM;
  config.pin_d7 = Y9_GPIO_NUM;

  config.pin_xclk =
    XCLK_GPIO_NUM;

  config.pin_pclk =
    PCLK_GPIO_NUM;

  config.pin_vsync =
    VSYNC_GPIO_NUM;

  config.pin_href =
    HREF_GPIO_NUM;

  config.pin_sccb_sda =
    SIOD_GPIO_NUM;

  config.pin_sccb_scl =
    SIOC_GPIO_NUM;

  config.pin_pwdn =
    PWDN_GPIO_NUM;

  config.pin_reset =
    RESET_GPIO_NUM;

  config.xclk_freq_hz =
    20000000;

  config.pixel_format =
    PIXFORMAT_JPEG;

  /* LOWER SIZE = MORE STABLE */

  config.frame_size =
    FRAMESIZE_QVGA;

  config.jpeg_quality =
    12;

  config.fb_count = 1;

  config.grab_mode =
    CAMERA_GRAB_LATEST;

  esp_err_t err =
    esp_camera_init(&config);

  if(err != ESP_OK){

    Serial.println(
      "Camera Init Failed"
    );

    return false;

  }

  Serial.println(
    "Camera Ready!"
  );

  return true;

}

/* =====================================
   SETUP
===================================== */

void setup(){

  Serial.begin(115200);

  Serial.println();

  pinMode(
    IR_SENSOR_PIN,
    INPUT
  );

  /* CAMERA */

  if(!initCamera()){

    Serial.println(
      "Restarting..."
    );

    delay(3000);

    ESP.restart();

  }

  /* WIFI */

  connectWiFi();

}

/* =====================================
   SEND IMAGE
===================================== */

void sendImageToServer(){

  camera_fb_t * fb =
    esp_camera_fb_get();

  if(!fb){

    Serial.println(
      "Camera Capture Failed"
    );

    return;

  }

  if(
    WiFi.status() ==
    WL_CONNECTED
  ){

    HTTPClient http;

    http.setTimeout(15000);

    http.begin(serverName);

    http.addHeader(
      "Content-Type",
      "image/jpeg"
    );

    Serial.println(
      "Sending Image..."
    );

    int httpResponseCode =
      http.POST(
        fb->buf,
        fb->len
      );

    Serial.print(
      "HTTP Response: "
    );

    Serial.println(
      httpResponseCode
    );

    /* SERVER RESPONSE */

    if(httpResponseCode > 0){

      String response =
        http.getString();

      Serial.println(
        "Prediction Result:"
      );

      Serial.println(
        response
      );

    }

    else{

      Serial.println(
        "Server Connection Failed!"
      );

      Serial.println(
        "CHECK:"
      );

      Serial.println(
        "1. Flask Running"
      );

      Serial.println(
        "2. Correct Laptop IP"
      );

      Serial.println(
        "3. Same WiFi"
      );

      Serial.println(
        "4. Firewall Disabled"
      );

    }

    http.end();

  }

  else{

    Serial.println(
      "WiFi Disconnected!"
    );

    connectWiFi();

  }

  esp_camera_fb_return(fb);

}

/* =====================================
   LOOP
===================================== */

void loop(){

  if(
    WiFi.status() !=
    WL_CONNECTED
  ){

    connectWiFi();

  }

  int irValue =
    digitalRead(
      IR_SENSOR_PIN
    );

  /* OBJECT DETECTED */

  if(irValue == LOW){

    Serial.println();

    Serial.println(
      "===================="
    );

    Serial.println(
      "Object Detected!"
    );

    sendImageToServer();

    Serial.println(
      "===================="
    );

    delay(5000);

  }

  else{

    Serial.println(
      "No Object"
    );

  }

  delay(500);

}