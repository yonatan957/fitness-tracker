document.addEventListener('DOMContentLoaded', () => {
    initWeightChart();
    initFeedback();
});

function initWeightChart() {
    const ctx = document.getElementById('weightChart');
    if (!ctx) return;

    const data = {
        labels: ['May 1', 'May 5', 'May 8', 'May 10', 'May 12', 'May 14'],
        datasets: [{
            label: 'Weight (kg)',
            data: [82.0, 81.5, 81.2, 81.0, 80.8, 80.5],
            borderColor: '#2563eb', // blue-600
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            fill: true,
            tension: 0.4,
            borderWidth: 3,
            pointBackgroundColor: '#fff',
            pointBorderColor: '#2563eb',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8
        }]
    };

    new Chart(ctx, {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#1f2937',
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.parsed.y} kg`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            weight: '600',
                            family: 'Inter'
                        },
                        color: '#9ca3af'
                    }
                },
                y: {
                    grid: {
                        color: '#f3f4f6'
                    },
                    ticks: {
                        font: {
                            family: 'Inter'
                        },
                        color: '#9ca3af'
                    }
                }
            }
        }
    });
}

function initFeedback() {
    const banner = document.getElementById('feedback-banner');
    const message = document.getElementById('motivational-message');
    
    if (!banner || !message) return;

    const feedbacks = [
        "3 days in a row! You're building a powerful habit.",
        "You're getting lighter! 1.5kg closer to your goal. Keep it up!",
        "New personal best in push-ups! Your strength is growing.",
        "That was your fastest 5km yet. You're becoming a speed machine!"
    ];

    // Pick a random feedback for the prototype demo
    const randomFeedback = feedbacks[Math.floor(Math.random() * feedbacks.length)];
    message.textContent = `"${randomFeedback}"`;
}
