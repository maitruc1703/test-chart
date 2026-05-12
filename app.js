(function () {
  if (typeof Chart === "undefined") {
    console.error("Chart.js chưa tải. Kiểm tra kết nối mạng hoặc CDN.");
    return;
  }

  Chart.defaults.color = "#94a3b8";
  Chart.defaults.borderColor = "rgba(255, 255, 255, 0.08)";
  Chart.defaults.font.family = "'DM Sans', system-ui, sans-serif";
  Chart.defaults.font.size = 12;

  Chart.defaults.plugins.tooltip.backgroundColor = "rgba(15, 23, 42, 0.94)";
  Chart.defaults.plugins.tooltip.titleColor = "#f1f5f9";
  Chart.defaults.plugins.tooltip.bodyColor = "#cbd5e1";
  Chart.defaults.plugins.tooltip.borderColor = "rgba(255, 255, 255, 0.12)";
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.plugins.tooltip.cornerRadius = 10;
  Chart.defaults.plugins.tooltip.displayColors = true;

  Chart.defaults.animation.duration = 900;
  Chart.defaults.animation.easing = "easeOutQuart";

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
          backgroundColor: "rgba(56, 189, 248, 0.14)",
          fill: true,
          tension: 0.38,
          pointRadius: 0,
          pointHoverRadius: 6,
          borderWidth: 2.5,
        },
        {
          label: "Đơn hàng",
          data: [120, 132, 140, 128, 155, 148, 168, 162, 175, 182, 195, 188],
          borderColor: "#a78bfa",
          backgroundColor: "rgba(167, 139, 250, 0.1)",
          fill: true,
          tension: 0.38,
          pointRadius: 0,
          pointHoverRadius: 6,
          borderWidth: 2.5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: "index" },
      plugins: {
        legend: {
          position: "bottom",
          labels: { boxWidth: 10, boxHeight: 10, padding: 16, usePointStyle: true },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: "rgba(255, 255, 255, 0.06)" },
          ticks: { padding: 8 },
        },
        x: {
          grid: { display: false },
          ticks: { padding: 6 },
        },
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
          hoverBackgroundColor: ["#5ccfff", "#bdb4fc", "#4ade80", "#fcd34d"],
          borderWidth: 2,
          borderColor: "#0f172a",
          hoverOffset: 10,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "64%",
      plugins: {
        legend: {
          position: "bottom",
          labels: { boxWidth: 10, boxHeight: 10, padding: 14, usePointStyle: true },
        },
      },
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
            "rgba(56, 189, 248, 0.85)",
            "rgba(167, 139, 250, 0.85)",
            "rgba(52, 211, 153, 0.85)",
            "rgba(251, 191, 36, 0.85)",
          ],
          borderRadius: 10,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: "rgba(255, 255, 255, 0.06)" },
          ticks: { padding: 8 },
        },
        x: {
          grid: { display: false },
          ticks: { padding: 6 },
        },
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
          backgroundColor: "rgba(52, 211, 153, 0.22)",
          pointBackgroundColor: "#34d399",
          pointBorderColor: "#0f172a",
          pointHoverBackgroundColor: "#6ee7b7",
          pointRadius: 4,
          borderWidth: 2,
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
          ticks: { stepSize: 2, backdropColor: "transparent" },
          grid: { color: "rgba(255, 255, 255, 0.08)" },
          angleLines: { color: "rgba(255, 255, 255, 0.08)" },
          pointLabels: { font: { size: 11 } },
        },
      },
      plugins: { legend: { display: false } },
    },
  });
})();
