document.addEventListener('DOMContentLoaded', () => {
    const pingValueEl = document.getElementById('ping-value');
    const statusIndicator = document.getElementById('status-indicator');
    const ctx = document.getElementById('latencyChart').getContext('2d');

    // Chart Configuration
    const maxDataPoints = 50;
    const initialData = new Array(maxDataPoints).fill(null);
    const labels = new Array(maxDataPoints).fill('');

    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Latency (ms)',
                data: initialData,
                borderColor: '#F0B90B',
                backgroundColor: 'rgba(240, 185, 11, 0.1)',
                borderWidth: 2,
                pointRadius: 0,
                pointHoverRadius: 4,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(15, 17, 21, 0.9)',
                    titleColor: '#a0a0a0',
                    bodyColor: '#fff',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1
                }
            },
            scales: {
                x: { display: false },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#666',
                        font: { family: 'Outfit' }
                    },
                    suggestedMin: 0,
                    suggestedMax: 200
                }
            },
            animation: {
                duration: 0 // Disable animation for real-time performance
            }
        }
    });

    // Color interpolation function
    function getColor(value) {
        if (value < 100) return '#2ed573'; // Green
        if (value < 300) return '#ffa502'; // Orange
        return '#ff4757'; // Red
    }

    async function fetchPing() {
        try {
            const response = await fetch('/api/ping');
            const data = await response.json();

            if (data.status === 'success') {
                const latency = data.latency;

                // Update text
                pingValueEl.textContent = latency.toFixed(0);

                // Update status indicator
                statusIndicator.classList.remove('error');
                statusIndicator.classList.add('active');
                statusIndicator.style.boxShadow = `0 0 15px ${getColor(latency)}`;
                statusIndicator.style.backgroundColor = getColor(latency);

                // Update Chart
                updateChart(latency);
            } else {
                handleError();
            }
        } catch (error) {
            console.error('Ping error:', error);
            handleError();
        }
    }

    function handleError() {
        pingValueEl.textContent = 'Err';
        statusIndicator.classList.remove('active');
        statusIndicator.classList.add('error');
        updateChart(null);
    }

    function updateChart(value) {
        const currentData = chart.data.datasets[0].data;

        // Remove oldest
        currentData.shift();
        // Add newest
        currentData.push(value);

        chart.update();
    }

    // Start polling
    fetchPing();
    setInterval(fetchPing, 2000);
});
