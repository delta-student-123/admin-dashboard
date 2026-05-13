// Sidebar Toggle Logic
const menuBtn = document.getElementById('menuBtn');
const closeBtn = document.getElementById('closeBtn');
const sidebar = document.getElementById('sidebar');

menuBtn.addEventListener('click', () => {
    sidebar.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
});

// Theme Toggle Logic
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    let newTheme = 'light';
    
    if (currentTheme === 'light' || !currentTheme) {
        newTheme = 'dark';
    }
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Update charts based on theme
    updateChartTheme(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fa-solid fa-sun';
        icon.style.color = '#ffce20';
    } else {
        icon.className = 'fa-solid fa-moon';
        icon.style.color = '';
    }
}

// Global Chart configuration defaults
Chart.defaults.font.family = "'Outfit', sans-serif";
Chart.defaults.color = getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim();

// Setup Charts
const revenueCtx = document.getElementById('revenueChart').getContext('2d');
const trafficCtx = document.getElementById('trafficChart').getContext('2d');

// Gradient for Revenue Chart
const revenueGradient = revenueCtx.createLinearGradient(0, 0, 0, 400);
revenueGradient.addColorStop(0, 'rgba(67, 24, 255, 0.5)');
revenueGradient.addColorStop(1, 'rgba(67, 24, 255, 0.05)');

const revenueChart = new Chart(revenueCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
        datasets: [{
            label: 'Revenue',
            data: [15000, 22000, 18000, 28000, 25000, 35000, 32000, 45000, 41000, 52000],
            borderColor: '#4318ff',
            backgroundColor: revenueGradient,
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#ffffff',
            pointBorderColor: '#4318ff',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                titleFont: { size: 14, family: "'Outfit', sans-serif" },
                bodyFont: { size: 14, family: "'Outfit', sans-serif" },
                padding: 12,
                cornerRadius: 8,
                displayColors: false,
                callbacks: {
                    label: function(context) {
                        return '$' + context.parsed.y.toLocaleString();
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim(),
                    drawBorder: false
                },
                ticks: {
                    callback: function(value) {
                        return '$' + value / 1000 + 'k';
                    }
                }
            },
            x: {
                grid: {
                    display: false,
                    drawBorder: false
                }
            }
        }
    }
});

const trafficChart = new Chart(trafficCtx, {
    type: 'doughnut',
    data: {
        labels: ['Organic Search', 'Social Media', 'Direct', 'Referral'],
        datasets: [{
            data: [45, 25, 20, 10],
            backgroundColor: [
                '#4318ff', // Primary
                '#05cd99', // Success
                '#ffce20', // Warning
                '#39b8ff'  // Info
            ],
            borderWidth: 0,
            hoverOffset: 4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%',
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 20,
                    usePointStyle: true,
                    pointStyle: 'circle'
                }
            },
            tooltip: {
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                titleFont: { size: 14, family: "'Outfit', sans-serif" },
                bodyFont: { size: 14, family: "'Outfit', sans-serif" },
                padding: 12,
                cornerRadius: 8,
            }
        }
    }
});

// Function to update chart colors dynamically on theme switch
function updateChartTheme(theme) {
    const isDark = theme === 'dark';
    const gridColor = isDark ? '#374151' : '#e2e8f0';
    const textColor = isDark ? '#9ca3af' : '#a3aed1';
    
    // Update Revenue Chart
    revenueChart.options.scales.x.ticks.color = textColor;
    revenueChart.options.scales.y.ticks.color = textColor;
    revenueChart.options.scales.y.grid.color = gridColor;
    
    // Update globally for Tooltips and Defaults
    Chart.defaults.color = textColor;
    
    // Smooth transition
    revenueChart.update('active');
    trafficChart.update('active');
}

// Initial initialization of chart styling based on active theme
if (body.getAttribute('data-theme') === 'dark') {
    updateChartTheme('dark');
} 