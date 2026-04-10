const API = 'http://localhost:5000/api/activities';
const token = localStorage.getItem('token');
if (!token) window.location.href = 'index.html';

let allActivities = [];
let currentFilter = 'all';
let myChart = null;

async function load() {
    try {
        const res = await fetch(API, { headers: { 'x-auth-token': token } });
        allActivities = await res.json();
        render();
    } catch (err) { console.error("Data load failed", err); }
}

function setFilter(category) {
    currentFilter = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText.toLowerCase() === category);
    });
    render();
}

function render() {
    const list = document.getElementById('list');
    const filtered = currentFilter === 'all' ? allActivities : allActivities.filter(a => a.category === currentFilter);

    // List Rendering
    list.innerHTML = filtered.map(a => `
        <li style="display:flex; justify-content:space-between; padding:12px; border-bottom:1px solid #eee">
            <span><strong>${a.activityType}</strong>: ${a.co2Value.toFixed(2)}kg</span>
            <button onclick="del('${a._id}')" style="color:red; border:none; background:none; cursor:pointer">Delete</button>
        </li>
    `).join('');

    // Totals & Progress
    const total = allActivities.reduce((sum, a) => sum + a.co2Value, 0);
    document.getElementById('total').innerText = `${total.toFixed(1)} kg`;
    document.getElementById('progress').style.width = Math.min((total / 50) * 100, 100) + '%';

    // Category Calculations
    const cats = {
        transport: allActivities.filter(a => a.category === 'transport').reduce((s, a) => s + a.co2Value, 0),
        food: allActivities.filter(a => a.category === 'food').reduce((s, a) => s + a.co2Value, 0),
        energy: allActivities.filter(a => a.category === 'energy').reduce((s, a) => s + a.co2Value, 0)
    };

    // Insights Requirement: Highest behavior + Kg Value
    if (total > 0) {
        const topKey = Object.keys(cats).reduce((a, b) => cats[a] > cats[b] ? a : b);
        const tips = { transport: "Walk for short trips!", food: "Try meat-free Mondays!", energy: "Unplug idle electronics!" };
        document.getElementById('insight-title').innerText = `Top Source: ${topKey.toUpperCase()} (${cats[topKey].toFixed(1)} kg)`;
        document.getElementById('insight-text').innerText = tips[topKey];
    }

    // Community Comparison
    const diff = total - 45;
    document.getElementById('community-stat').innerHTML = total > 45 ? 
        `<span style="color:#e74c3c">↑ ${diff.toFixed(1)}kg above</span> average.` : 
        `<span style="color:#2ecc71">↓ ${Math.abs(diff).toFixed(1)}kg below</span> average!`;

    updateChart(Object.values(cats));
}

function updateChart(dataValues) {
    const ctx = document.getElementById('emissionsChart').getContext('2d');
    if (myChart) myChart.destroy(); // Fix for disappearing bars
    
    myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Transport', 'Food', 'Energy'],
            datasets: [{
                label: 'kg CO2',
                data: dataValues,
                backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true } },
            plugins: { legend: { display: false } }
        }
    });
}

document.getElementById('act-form').onsubmit = async (e) => {
    e.preventDefault();
    const select = document.getElementById('type');
    const category = select.options[select.selectedIndex].getAttribute('data-category');
    
    const body = {
        activityType: select.value,
        category: category,
        quantity: document.getElementById('qty').value,
        date: document.getElementById('date').value
    };

    await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
        body: JSON.stringify(body)
    });
    load();
};

async function del(id) {
    if (confirm('Delete?')) {
        await fetch(`${API}/${id}`, { method: 'DELETE', headers: { 'x-auth-token': token } });
        load();
    }
}

function logout() { localStorage.clear(); window.location.href = 'index.html'; }
load();