from flask import Flask, render_template, jsonify
import time
import requests

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/ping')
def ping_binance():
    try:
        start_time = time.time()
        # Binance API endpoint for connectivity check
        response = requests.get('https://api.binance.com/api/v3/ping', timeout=5)
        end_time = time.time()
        
        if response.status_code == 200:
            latency_ms = (end_time - start_time) * 1000
            return jsonify({
                'status': 'success',
                'latency': round(latency_ms, 2),
                'server': 'Binance API'
            })
        else:
            return jsonify({
                'status': 'error',
                'message': f'Status Code: {response.status_code}'
            }), 502
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
