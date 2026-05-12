(function () {
  if (typeof Chart === "undefined") {
    console.error("Chart.js chưa tải. Kiểm tra kết nối mạng hoặc CDN.");
    return;
  }

  Chart.defaults.color = "#94a3b8";
  Chart.defaults.borderColor = "rgba(255,255,255,0.08)";
  Chart.defaults.font.family = "'DM Sans', system-ui, sans-serif";

  const months = ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"];

  new Chart(document.getElementById("chartLine"), {
    type: "line",
    data: {
      labels: months,
      datasets: [
        {
          label: "Lượt xem (nghìn)",
          data: [42, 45, 52, 48, 61, 58, 72, 69, 78, 85, 91, 88],
          borderColor: "#38bdf8",
          backgroundColor: "rgba(56, 189, 248, 0.15)",
          fill: true,
          tension: 0.35,
          pointRadius: 3,
        },
        {
          label: "Đơn hàng",
          data: [120, 132, 140, 128, 155, 148, 168, 162, 175, 182, 195, 188],
          borderColor: "#a78bfa",
          backgroundColor: "rgba(167, 139, 250, 0.1)",
          fill: true,
          tension: 0.35,
          pointRadius: 3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } },
      scales: {
        y: { beginAtZero: true, grid: { color: "rgba(255,255,255,0.06)" } },
        x: { grid: { display: false } },
      },
    },
  });

  new Chart(document.getElementById("chartDoughnut"), {
    type: "doughnut",
    data: {
      labels: ["Organic", "Paid", "Social", "Email"],
      datasets: [
        {
          data: [38, 28, 22, 12],
          backgroundColor: ["#38bdf8", "#a78bfa", "#34d399", "#fbbf24"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      plugins: { legend: { position: "bottom", labels: { boxWidth: 12 } } },
    },
  });

  new Chart(document.getElementById("chartBar"), {
    type: "bar",
    data: {
      labels: ["Bắc", "Trung", "Nam", "Tây Nguyên"],
      datasets: [
        {
          label: "Doanh số",
          data: [420, 310, 580, 190],
          backgroundColor: [
            "rgba(56, 189, 248, 0.75)",
            "rgba(167, 139, 250, 0.75)",
            "rgba(52, 211, 153, 0.75)",
            "rgba(251, 191, 36, 0.75)",
          ],
          borderRadius: 8,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: "rgba(255,255,255,0.06)" } },
        x: { grid: { display: false } },
      },
    },
  });

  new Chart(document.getElementById("chartRadar"), {
    type: "radar",
    data: {
      labels: ["Tuần 1", "Tuần 2", "Tuần 3", "Tuần 4"],
      datasets: [
        {
          label: "CSAT",
          data: [7.2, 8.1, 7.9, 8.6],
          borderColor: "#34d399",
          backgroundColor: "rgba(52, 211, 153, 0.25)",
          pointBackgroundColor: "#34d399",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          beginAtZero: true,
          max: 10,
          ticks: { stepSize: 2 },
          grid: { color: "rgba(255,255,255,0.08)" },
          angleLines: { color: "rgba(255,255,255,0.08)" },
        },
      },
      plugins: { legend: { display: false } },
    },
  });
})();
