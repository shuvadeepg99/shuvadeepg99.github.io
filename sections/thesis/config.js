Site.content("thesis", {
  title: "Masters thesis",
  name: "Hybrid Demand Forecasting and Scenario-Based Supply Optimisation for Water Distribution Networks: Evidence from UK Supply Zones",
  facts: [
    { label: "Grade",   value: "A+ (10/10)" },
    { label: "Course",  value: "MG 299" },
    { label: "Credits", value: "0:16" },
    { label: "Term",    value: "January 2026, IISc Bangalore" },
    { label: "Domain",  value: "Water infrastructure, forecasting, operations research" },
  ],

  // The diagram: models feed the forecast, the forecast and limits feed the optimiser.
  flow: {
    models: [
      { name: "Prophet", job: "multi-seasonality decomposition" },
      { name: "VAR",     job: "joint modelling across supply zones" },
      { name: "XGBoost", job: "non-linear pattern extraction" },
    ],
    forecast: { name: "Demand forecast", job: "per UK regional supply zone" },
    limits: ["Plant capacities", "Reservoir levels", "Infrastructure constraints"],
    optimiser: { name: "MILP", job: "allocates supply sources" },
    output: { name: "Operational schedule", job: "across UK distribution zones" },
  },

  parts: [
    {
      name: "Hybrid demand forecasting",
      text: "Developed a hybrid architecture combining **Prophet** (multi-seasonality decomposition), **VAR** (multi-variable joint modelling across supply zones), and **XGBoost** (non-linear pattern extraction) to predict water consumption demand across UK regional supply zones.",
    },
    {
      name: "Supply optimisation",
      text: "Formulated a **Mixed Integer Linear Programme** using demand forecasts, plant capacities, reservoir levels, and infrastructure constraints to optimise supply source allocation and generate detailed operational scheduling plans across UK distribution zones.",
    },
  ],
  tags: ["Prophet", "VAR", "XGBoost", "MILP", "Optimisation", "Python", "Time Series", "UK Water Data"],
});
