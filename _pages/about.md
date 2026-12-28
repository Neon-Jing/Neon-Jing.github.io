---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>

I am **Hongji Li**, a Ph.D. student in Machine Learning at Mohamed bin Zayed University of Artificial Intelligence (MBZUAI). My research centers on data mining, multimodal large language models, and representation learning, with a focus on how models extract, organize, and use signals from user behavior, multimodal content, and large-scale interaction data.

I am especially interested in building representations that remain useful beyond clean benchmark settings. For example, in recommender systems and value prediction, the hardest problems often come from noisy modalities, delayed feedback, shifting user cohorts, and rare but important high-value cases. My goal is to connect representation-level understanding with decision-facing AI systems: models should not only predict well, but also support reliable reasoning, adaptation, and intervention in realistic environments.

Before starting my Ph.D., I studied Artificial Intelligence at Lanzhou University and worked across academic and industrial research settings, including Alibaba Group, MBZUAI, University College Dublin, Westlake University, and UNC Chapel Hill. These experiences shaped my interest in methods that are technically grounded, empirically useful, and aware of the gap between model behavior and real-world deployment.

# 🔥 News
- *2026*: &nbsp;🎉 **On the Role of Language Representations in Auto-Bidding: Findings and Implications** appears at **CIKM 2026**.
- *2026*: &nbsp;🎉 **Multi-Adapter Representation Interventions via Energy Calibration** is accepted to **ICML 2026**.
- *2026*: &nbsp;🎉 **Towards Reasoning-Preserving Unlearning in Multimodal Large Language Models** appears at **CVPR 2026**, and **Distill Any Depth** in **CVPR 2026 Findings**.
- *2026*: &nbsp;🎉 **PIXEL** appears at **WWW 2026**.
- *2025*: &nbsp;🎉 **Frequency-Decoupled Distillation for Efficient Multimodal Recommendation** appears at **CIKM 2025**.
- *2025*: &nbsp;🎉 **Teach Me How to Denoise** appears at **WSDM 2025**.

# 📝 Publications

{% for group in site.data.publication_topics %}
{% assign papers = site.data.publications | where: "topic", group.key %}
{% if papers.size > 0 %}
<details open data-publications>
<summary><span class="pub-group-title">{{ group.title }}</span></summary>
{% for paper in papers %}{% include paper_box.html paper=paper %}{% endfor %}
</details>
{% endif %}
{% endfor %}

# 📖 Educations
- **Ph.D. in Machine Learning**, Mohamed bin Zayed University of Artificial Intelligence (MBZUAI), Abu Dhabi, UAE.
- **B.AI** (Artificial Intelligence), Lanzhou University, China.

# 💻 Internships
- *2025.05 - Present*, **Algorithm Engineering Intern**, Alibaba Group. Generative LTV prediction and confirmed GMV forecasting, with emphasis on production-facing value prediction and decision-oriented modeling.
- *2025.06 - Present*, **Remote Research**, MBZUAI. Advisor: Dr. Lijie Hu. LLM alignment, privacy safety, and explainable AI.
- *2023.12 - 2025.02*, **Visiting Student**, University College Dublin. Advisor: Dr. Ruihai Dong. Explainable recommendation algorithms and their industrial implementation.
- *2023.05 - 2023.11*, **Visiting Student**, AGI Lab, Westlake University. Advisor: Dr. Chi Zhang. Monocular depth estimation and AI-generated content.
- *2022.06 - 2022.09*, **Remote Research**, University of North Carolina at Chapel Hill. Advisor: Dr. Edward Gehringer. How artificial intelligence can enhance student learning in online platforms.
