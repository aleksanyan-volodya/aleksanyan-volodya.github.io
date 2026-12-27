---
layout: page
title: D-MPNN poster
permalink: /posters/dmpnn/
description: "Paper presentation: Analyzing Learned Molecular Representations for Property Prediction (Yang et al., 2019)."
nav: false
sitemap: false
noindex: true
---

<style>
  .poster-actions { display: flex; flex-wrap: wrap; gap: 0.6rem; margin: 0.4rem 0 1.2rem; }
  .poster-actions a {
    padding: 0.45rem 1rem; border-radius: 999px; font-weight: 600; text-decoration: none;
    border: 1px solid var(--global-theme-color); color: var(--global-theme-color);
  }
  .poster-actions a.primary { background: var(--global-theme-color); color: var(--global-bg-color); }
  .poster-frame { width: 100%; height: 85vh; border: 1px solid var(--global-divider-color); border-radius: 6px; }
  .poster-img { width: 100%; height: auto; border: 1px solid var(--global-divider-color); border-radius: 6px; display: none; }
  @media (max-width: 768px) {
    .poster-frame { display: none; }
    .poster-img { display: block; }
  }
</style>

Poster presenting **K. Yang, K. Swanson, W. Jin, C. Coley, …, T. Jaakkola, K. Jensen, R. Barzilay**,
_Analyzing Learned Molecular Representations for Property Prediction_, J. Chem. Inf. Model. 59(8), 2019,
with my from-scratch reproduction of the D-MPNN on ESOL and an extension on message-passing depth.

Master 2 Mathématiques et IA.

<div class="poster-actions">
  <a class="primary" href="{{ '/assets/posters/Aleksanyan_DMPNN_poster.pdf' | relative_url }}" target="_blank" rel="noopener">Open PDF</a>
  <a href="{{ '/assets/posters/Aleksanyan_DMPNN_poster.pdf' | relative_url }}" download>Download</a>
  <a href="https://doi.org/10.1021/acs.jcim.9b00237" target="_blank" rel="noopener">Original paper</a>
</div>

<iframe class="poster-frame" src="{{ '/assets/posters/Aleksanyan_DMPNN_poster.pdf' | relative_url }}#view=FitH" title="D-MPNN poster (PDF)"></iframe>

<a href="{{ '/assets/posters/Aleksanyan_DMPNN_poster.pdf' | relative_url }}" target="_blank" rel="noopener">
  <img class="poster-img" src="{{ '/assets/posters/Aleksanyan_DMPNN_poster.png' | relative_url }}" alt="Poster: Analyzing Learned Molecular Representations for Property Prediction, presented by Volodya Aleksanyan">
</a>
