# Binance Latency Monitor

A beautiful, real-time dashboard to monitor the latency (ping) between this server and the Binance API. Built with Python (Flask) and Chart.js.

## Local Setup

1.  **Install Dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

2.  **Run the Application**:
    ```bash
    python app.py
    ```

3.  **View**:
    Open your browser to `http://localhost:5000`.

## Deployment to AWS

This application is ready to be deployed to AWS services like **Elastic Beanstalk** or **App Runner**.

### Option 1: AWS App Runner (Recommended)
1.  Push this code to a GitHub repository.
2.  Go to AWS App Runner console.
3.  Create a service linked to your GitHub repo.
4.  Configure the build:
    *   **Runtime**: Python 3
    *   **Build Command**: `pip install -r requirements.txt`
    *   **Start Command**: `python app.py`

### Option 2: Elastic Beanstalk
1.  Initialize an Elastic Beanstalk environment for Python.
2.  Upload code or connect via GitHub.
3.  Ensure the WSGI path is configured to `app:app` (default for Flask usually works).

## Features
*   **Real-time Latency**: Measures the time it takes to request `api.binance.com`.
*   **Visual Chart**: Live graph of latency over time.
*   **Premium UI**: Glassmorphism design with animated background.
