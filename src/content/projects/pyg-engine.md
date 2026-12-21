---
title: pyg-engine
summary: A 2D game engine for Python with a Rust core and GPU rendering through wgpu. About 2.26x the frame rate of pygame in its benchmark.
year: "2025"
role: Author
stack: [Rust, Python, wgpu]
order: 5
status: ongoing
links:
  - { label: GitHub, url: "https://github.com/aram-ap/pyg-engine" }
  - { label: API reference, url: "https://aram-ap.github.io/pyg-engine/" }
cover: ./img/pyg-logo.png
coverAlt: The PyG-Engine logo, a pixel-art pig next to the name
---

pyg-engine started as a way to stop rewriting the same game boilerplate in pygame. It's now a Python engine on a Rust core, with rendering on the GPU through wgpu (Vulkan, DirectX 12, Metal or OpenGL, depending on the platform). It's in alpha.

In a fixed 1920×1080 benchmark, pyg-engine runs at about **2.26 times** the frame rate of pygame.

## Features

- **Rust core:** the heavy lifting is in Rust, for speed and memory safety, with a Python API that feels natural to Python developers.
- **Drawing:** lines, rectangles, circles, arcs, pixels and text in pixel coordinates.
- **Meshes and game objects:** textured quads and a component-based object system.
- **Threads:** drawing commands can come from background Python threads.
- **UI and input:** built-in UI components with callbacks, and an input system with axes, key macros and events.
- **Logging:** tracing-based logs with file output and levels.

```python
import pyg_engine as pyg

engine = pyg.Engine()
engine.draw([
    pyg.Rect(position=pyg.Vec2(60, 120), width=180, height=90,
             color=pyg.Color.ORANGE, filled=False, thickness=3.0),
])
engine.run(title="My First Window", width=800, height=600)
```

![The snake example running in pyg-engine](./img/pyg-snake.gif)
