import random
import pandas as pd

def generate_ship_data(n=30):
    data = []

    for i in range(n):
        ship_id = f"Ship_{i}"
        lat = 10 + random.uniform(-2, 2)
        lon = 80 + random.uniform(-2, 2)
        speed = random.uniform(5, 20)
        ais = random.choice([1,1,1,0])

        if random.random() < 0.15:
            speed = 0

        data.append([ship_id, lat, lon, speed, ais])

    return pd.DataFrame(data, columns=["id","lat","lon","speed","ais"])