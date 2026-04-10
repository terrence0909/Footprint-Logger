let myChart;
function initChart(data = [0, 0, 0]) {
  const ctx = document.getElementById('chart').getContext('2d');
  if (myChart) myChart.destroy();
  myChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Transport', 'Food', 'Energy'],
      datasets: [{ label: 'kg CO2', data, backgroundColor: '#343a40' }]
    }
  });
}