// A skill that matches a tag on a project, job or the thesis (same spelling)
// becomes a button that searches for the work that used it.
Site.content("skills", {
  title: "Skills",
  groups: [
    { name: "Languages",                  skills: ["Python", "R", "SQL"] },
    { name: "ML and deep learning",       skills: ["PyTorch", "TensorFlow", "Keras", "HuggingFace", "Scikit-learn", "NumPy", "Pandas", "Matplotlib", "SciPy"] },
    { name: "LLM and AI tools",           skills: ["OpenAI API", "LLaMA 3.1", "Mistral OCR", "Chroma DB", "FAISS", "RAG Pipelines", "Streamlit"] },
    { name: "Forecasting and optimisation", skills: ["Prophet", "XGBoost", "VAR", "ExtraTrees", "MILP", "Google Earth Engine"] },
    { name: "Competencies",               skills: ["Statistical Modelling", "Quantitative Analysis", "Operations Research", "Transformer Architecture", "Portfolio Optimisation"] },
  ],
});
