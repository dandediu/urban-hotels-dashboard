document.addEventListener("DOMContentLoaded", () => {
  const data = {
    labels: [
      "08:00AM",
      "10:00AM",
      "12:00PM",
      "02:00PM",
      "04:00PM",
      "06:00PM",
      "08:00PM",
      "10:00PM",
    ],
    datasets: [{ values: [2, 4, 5, 8, 2, 12, 4, 6] }],
  };

  new frappe.Chart("#hourlyGuestsChart", {
    data: data,
    type: "axis-mixed",
    height: 160,
    colors: ["#64748b"],
    lineOptions: { regionFill: 1, spline: 0 },
    axisOptions: {
      yAxisMode: "tick",
    },
  });
});
