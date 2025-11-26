import requests
import time
from datetime import datetime

# URL del endpoint
URL = "http://localhost:3000/sensor/temperatura"

# Número de veces que se repetirá el envío
n = 200  # cámbialo si quieres

# Temperatura inicial
temperatura = 6

for i in range(n):
    # Generar tiempo actual
    tiempo_actual = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    # Armar el JSON
    data = {
        "tiempo": tiempo_actual,
        "temperatura": temperatura
    }

    # Hacer POST
    try:
        response = requests.post(URL, json=data)
        print("Envio {}/{} - Data: {} - Respuesta: {}".format(
            i+1, n, data, response.status_code
        ))
    except Exception as e:
        print("Error al enviar:", e)

    # Esperar 5 segundos
    time.sleep(5)
