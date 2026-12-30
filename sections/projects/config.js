// Newest work first. Each project:
//   area    one of the filter names below
//   result  optional headline number, shown large
//   links   optional, e.g. [{ label: "Code", url: "https://github.com/..." }]
Site.content("projects", {
  title: "Projects",
  areas: ["LLM & NLP", "Quant finance", "ML & statistics"],
  projects: [
    {
      name: "Multimodal RAG System for Scientific PDFs",
      area: "LLM & NLP",
      date: "Dec 2025",
      points: [
        "End-to-end multimodal RAG pipeline for Q&A over PDFs using text, tables, and images.",
        "Multi-vector semantic retrieval with **OpenAI embeddings** + Chroma DB for precise context grounding.",
        "LLM ensemble: **Grok LLaMA** for summarisation + **GPT-4o-mini** for multimodal Q&A, for hallucination-resistant responses.",
      ],
      tags: ["OpenAI Embeddings", "Chroma DB", "GPT-4o-mini", "LLaMA"],
    },
    {
      name: "YouTube Transcript LLM Chatbot",
      area: "LLM & NLP",
      date: "Dec 2025",
      points: [
        "RAG chatbot ingesting YouTube transcripts with **FAISS** semantic search + HuggingFace embeddings.",
        "Grounded responses via **LLaMA 3.1** (HuggingFace Endpoint).",
        "Production-ready **Streamlit** app with secure API key management and real-time video Q&A.",
      ],
      tags: ["FAISS", "HuggingFace", "LLaMA 3.1", "Streamlit"],
    },
    {
      name: "Predictive Analysis of Automobile Fuel Efficiency",
      area: "ML & statistics",
      date: "Oct 2025",
      result: { value: "0.734", label: "cross-validated R²" },
      points: [
        "Multivariate regression with transformation techniques, interaction terms, VIF-based feature selection, and **LASSO** regularisation.",
        "Cross-validated **R² of 0.734** with full residual diagnostics and heteroscedasticity correction.",
      ],
      tags: ["LASSO", "VIF Selection", "R", "Regression"],
    },
    {
      name: "Pricing Bermudan Options: Longstaff–Schwartz & Binomial Tree",
      area: "Quant finance",
      date: "Apr 2025",
      result: { value: "4.29–4.51", label: "price range across four methods" },
      points: [
        "Implemented **Binomial Tree** and **Longstaff–Schwartz Monte Carlo** methods to price Bermudan put options under GBM.",
        "Compared Binomial, LSM, Broadie–Cao lower bound, and Richardson extrapolation: consistent within ≈ 4.29–4.51.",
        "Estimated Greeks (Delta, Theta) via finite difference methods.",
      ],
      tags: ["Longstaff-Schwartz", "GBM", "Greeks", "Monte Carlo"],
    },
    {
      name: "Attention Head Pruning in T5 Transformer",
      area: "LLM & NLP",
      date: "Mar 2025",
      result: { value: "40%", label: "sparsity for a 15% BLEU drop" },
      points: [
        "Gradient-based pruning achieving **40% sparsity** with only 15% BLEU drop: task-aware model compression.",
        "Cross-attention heads identified as most critical; BLEU drops to near-zero beyond 60% sparsity.",
      ],
      tags: ["T5", "PyTorch", "Attention Pruning", "BLEU"],
    },
    {
      name: "Option Pricing & Delta Hedging: Black–Scholes",
      area: "Quant finance",
      date: "Mar 2025",
      points: [
        "Monte Carlo simulation under **Black–Scholes** to evaluate delta hedging strategies, hedge errors, and rebalancing frequency.",
        "Empirical delta hedging on **NSE-traded European options**: estimated implied volatility and quantified hedging errors.",
      ],
      tags: ["Black-Scholes", "NSE Options", "Monte Carlo", "Python"],
    },
    {
      name: "Transliteration of Indian Names: RNN Seq2Seq",
      area: "LLM & NLP",
      date: "Feb 2025",
      result: { value: "17.5% → 32%", label: "accuracy after adding attention" },
      points: [
        "Character-level Seq2Seq with attention: accuracy from **17.5% → 32%**, BLEU 0.53 → 0.63.",
        "Integrated attention decoding with greedy and beam search for improved transliteration quality.",
      ],
      tags: ["RNN", "Attention", "Beam Search", "PyTorch"],
    },
    {
      name: "Neural Language Modelling: N-grams, FFNNs, RNNs",
      area: "LLM & NLP",
      date: "Feb 2025",
      points: [
        "N-gram, FFNN, and RNN-based language models for next-token prediction with learned vocabulary embeddings.",
        "Perplexity-based evaluation pipeline with subword tokenisation, sequence padding, and hyperparameter tuning.",
      ],
      tags: ["N-gram", "FFNN", "RNN", "Perplexity"],
    },
    {
      name: "Text Classification: Naive Bayes & Discriminative Models",
      area: "LLM & NLP",
      date: "Jan 2025",
      result: { value: "86.35%", label: "accuracy on IMDB" },
      points: [
        "Generative Naive Bayes from scratch: **85% accuracy** on IMDB dataset.",
        "Google News 300D **Word2Vec** embeddings with Euclidean/cosine similarity measures.",
        "Bag-of-Words + averaged word embeddings: **86.35% accuracy** on IMDB.",
      ],
      tags: ["Naive Bayes", "Word2Vec", "IMDB", "Python"],
    },
    {
      name: "Customer Segmentation: K-Means Clustering",
      area: "ML & statistics",
      date: "Nov 2024",
      result: { value: "7,800+", label: "shopping records clustered" },
      points: [
        "Preprocessed **7,800+ Amazon shopping records**: handled missing values, outliers, and data consistency.",
        "K-Means clustering on purchase behaviour to identify high-value segments and optimise marketing strategy.",
        "Statistical inference (Welch's t-test, Chi-square, correlation) to uncover key drivers of spending behaviour.",
      ],
      tags: ["K-Means", "Welch's t-test", "Chi-square", "Python"],
    },
    {
      name: "Portfolio Optimisation: Monte Carlo Simulation",
      area: "Quant finance",
      date: "Oct 2024",
      points: [
        "Historical returns, log-returns, correlation and covariance matrices for **Nifty 50** stocks.",
        "Monte Carlo simulation + quadratic programming: evaluated minimum Beta and maximum **Sharpe ratio** portfolios.",
      ],
      tags: ["Monte Carlo", "Nifty 50", "Sharpe Ratio", "Python"],
    },
  ],
});
