Site.content("experience", {
  title: "Experience",
  jobs: [
    {
      company: "Wipro Limited",
      role: "AI Scientist, Advanced AI & Engineering Group",
      dates: "Jul 2026 – Present",
      current: true,
      points: [
        "Building a **self-improving coding agent** by implementing the *Self Harness* paper on an open-source LLM self-hosted on an **NVIDIA DGX H100** server, using **verifiable rewards (RLVR)** from test execution outcomes to iteratively refine the agentic harness, targeting **Terminal-Bench 2.1** and **SWE-bench Verified**.",
        "Fine-tuned **YOLO** and **Grounding DINO** models for object detection and segmentation tasks, optimizing for accuracy on real-world industrial imagery.",
        "Designed and executed **testing and evaluation** frameworks to benchmark model performance, driving iterative improvements across the compliance monitoring pipeline.",
      ],
      tags: ["Self Harness", "RLVR", "Terminal-Bench 2.1", "SWE-bench Verified", "YOLO", "Grounding DINO"],
    },
    {
      company: "Arcadis IBI Group",
      role: "Data Science Intern",
      dates: "Jan 2026 – Jun 2026",
      points: [
        "Built UK regional water demand forecasting models using **Prophet, XGBoost,** and **ExtraTrees** with advanced time-series feature engineering.",
        "Extracted NDVI and geospatial predictors via **Google Earth Engine** (KML polygons); conducted cost–benefit analysis for resource planning.",
        "Developed **PAIR (Permit AI Reviewer)**, an end-to-end document review tool using Mistral 2505 OCR, openpyxl, and PyPDF2 to automate permit checks.",
      ],
      tags: ["Prophet", "XGBoost", "ExtraTrees", "Google Earth Engine", "Mistral OCR"],
    },
    {
      company: "Honeywell International Inc.",
      role: "Intern, Masters AI",
      dates: "May 2025 – Jul 2025",
      points: [
        "Implemented a **multi-level error logging framework** (Debug, Info, Warning, Error) across ML data pipelines for operational traceability.",
        "Fine-tuned ML models on high-quality preprocessed site data, achieving **97.48% accuracy on clean data** and 68.73% on unseen data.",
      ],
      tags: ["ML Pipeline", "Python", "Model Evaluation"],
    },
  ],
});
