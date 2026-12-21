---
title: Mini Chris Box
summary: A payload test box with six programmable power outputs, each rated 6 A at 32 V, plus a desktop app that monitors and controls it over the network.
year: "2025"
role: Lead engineer
stack: [KiCad, C++, Teensy 4.1, Python, PyQt6, pyqtgraph]
order: 3
status: complete
links:
  - { label: GitHub, url: "https://github.com/aram-ap/MiniChrisBoxPowerAnalyzer" }
cover: ./img/mcb-interface.png
coverAlt: The Mini Chris Box desktop app plotting voltage and current for several outputs
---

I built the Mini Chris Box to test our [RockSat-X 2025](/projects/nasa-rocksat-2025/) payload on the ground. It powers the payload the way the rocket would, measures what each part draws, and runs scripted on/off sequences so a whole flight can be rehearsed on the bench.

## The box

- A Teensy 4.1 controls six power outputs, each rated 6 A at 32 V, named for the rocket's power lines (GSE-1, GSE-2, TE-R, TE-1, TE-2, TE-3).
- Each output can be switched on its own or all together, with a lock and a safety stop.
- Scripts loaded onto the Teensy switch outputs on a timeline, like the rocket's timer events.

## The app

The desktop app is written in Python with PyQt6 and pyqtgraph. It connects over TCP, UDP or USB serial.

- Live plots of voltage, current, power and energy for every output, at up to 20 updates a second.
- Controls for each output, the fan speed and the scripts on the Teensy.
- A file mode that reopens logged runs, and export to text, CSV or Excel.

![The app's device view: controls on the left, plots for one output in the middle and statistics on the right](./img/mcb-device.png)
