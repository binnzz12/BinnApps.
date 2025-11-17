const ChartJS = window.Chart;

function RevenueChart() {
  try {
    const chartRef = React.useRef(null);

    React.useEffect(() => {
      if (chartRef.current) {
        const ctx = chartRef.current.getContext('2d');
        const chart = new ChartJS(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
            datasets: [{
              label: 'Pendapatan',
              data: [1200000, 1900000, 1500000, 2100000, 1800000, 2450000],
              borderColor: '#6366f1',
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              tension: 0.4,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false }
            },
            scales: {
              y: { 
                ticks: { color: '#a0aec0' },
                grid: { color: 'rgba(139, 92, 246, 0.1)' }
              },
              x: { 
                ticks: { color: '#a0aec0' },
                grid: { display: false }
              }
            }
          }
        });

        return () => chart.destroy();
      }
    }, []);

    return (
      <div className="neon-card" data-name="revenue-chart" data-file="components/RevenueChart.js">
        <h3 className="text-xl font-bold mb-4">Grafik Pendapatan</h3>
        <div style={{ height: '300px' }}>
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('RevenueChart component error:', error);
    return null;
  }
}