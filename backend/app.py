from flask import Flask, jsonify
from flask_cors import CORS

from simulator import generate_ship_data
from anomaly import detect_anomalies

app = Flask(__name__)
CORS(app)

# 👉 ADD HERE
@app.route("/")
def home():
    return "OceanWatch API Running 🚀"

# Existing route
@app.route("/data")
def get_data():
    df = generate_ship_data(30)
    result = detect_anomalies(df)
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)