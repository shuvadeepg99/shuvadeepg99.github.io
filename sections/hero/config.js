Site.content("hero", {
  name: "Shuvadeep Ghosh",
  intro: "AI Scientist at Wipro, building a self-improving coding agent and fine-tuning vision models for industrial use.",
  detail: "Masters in Data Science & Business Analytics, Indian Institute of Science, Bangalore. Batch Gold Medalist, 2026.",

  // The first button is the highlighted one.
  buttons: [
    { label: "View projects",   url: "#projects" },
    { label: "Academic record", url: "#courses" },
  ],

  figures: [
    { value: "8.80",   label: "CGPA out of 10, IISc" },
    { value: "9.36",   label: "CGPA out of 10, B.Tech" },
    { value: "AIR 50", label: "GATE 2024, Mechanical" },
    { value: "A+",     label: "Masters thesis" },
  ],

  photo: {
    src: "img_shuvadeep.jpeg",
    alt: "Shuvadeep Ghosh, arms folded in a white shirt and sunglasses, in front of a stone memorial with red domes",
    zoom: 1.5,       // 1 shows the whole width of the photo
    focus: "51% 55%", // the point that stays in frame: across, down
  },
});
