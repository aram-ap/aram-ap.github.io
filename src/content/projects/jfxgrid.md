---
title: JFXGrid
summary: A fast heatmap charting library for JavaFX, built to show matrices at more than 60 frames a second.
year: "2024"
role: Author
stack: [Java, JavaFX]
order: 11
status: ongoing
links:
  - { label: GitHub, url: "https://github.com/aram-ap/JFXGrid" }
cover: ./img/jfxgrid.jpeg
coverAlt: Two JFXGrid heatmaps, one smooth and one noisy, with colour scales
---

I wrote JFXGrid while building an app that processes and shows LiDAR sensor data. The JavaFX charting libraries I tried couldn't draw heatmaps at video speed (above 60 frames a second), and wouldn't keep pixels square. JFXGrid focuses on real-time heatmaps of matrices.

It's in early development: the framework is in place, and many features are still to come.
