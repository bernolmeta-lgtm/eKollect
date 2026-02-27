let chartInstance = null;

async function loadDashboard() {
  const res = await fetch("/reports");
  const data = await res.json();

  document.getElementById("total").textContent = data.length;
  document.getElementById("pending").textContent = data.filter(r => r.status==="pending").length;
  document.getElementById("collected").textContent = data.filter(r => r.status==="collected").length;

  const list = document.getElementById("reportsList");
  list.innerHTML = "";

  data.forEach(r => {
    const li = document.createElement("li");
    li.innerHTML = `${r.location} - ${r.wasteType} - ${r.status} <button onclick="collect(${r.id})">✔</button>`;
    list.appendChild(li);
  });

  const types = {};
  data.forEach(r => types[r.wasteType] = (types[r.wasteType] || 0) + 1);

  const ctx = document.getElementById("chart").getContext("2d");
  if(chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: Object.keys(types),
      datasets: [{ label: "Répartition des déchets", data: Object.values(types) }]
    },
    options: { responsive:true, maintainAspectRatio:false }
  });
}

async function collect(id){
  await fetch("/collect/"+id, {method:"POST"});
  loadDashboard();
}

loadDashboard();