from sklearn.ensemble import IsolationForest

def detect_anomalies(df):
    model = IsolationForest(contamination=0.15)

    df["ml"] = model.fit_predict(df[["lat","lon","speed"]])

    result = []

    for _, row in df.iterrows():
        risk = 0

        if row["ais"] == 0:
            risk += 3
        if row["speed"] < 1:
            risk += 2
        if row["ml"] == -1:
            risk += 2

        result.append({
            "id": row["id"],
            "lat": row["lat"],
            "lon": row["lon"],
            "risk": risk
        })

    return result