---
title: "RockSat-X 2025: ATLAS"
summary: Lead electrical engineer for a NASA RockSat-X sounding-rocket payload. I designed the flight computer and led ATLAS, a LiDAR scanner that extends from the rocket at apogee.
year: "2025"
role: Lead electrical engineer
stack: [KiCad, C++, Teensy 4.1, Python, LiDAR, Power systems]
order: 2
status: complete
links:
  - { label: GitHub, url: "https://github.com/aram-ap/NASA-RockSatX-2025" }
  - { label: NASA RockSat-X, url: "https://www.nasa.gov/wallops/stem/rocksatx/" }
cover: ./img/atlas-logo.png
coverAlt: ATLAS mission logo
---

In my second year on NASA RockSat-X I moved from software to electronics. As lead electrical engineer I was responsible for every electrical subsystem on the payload: power distribution, the flight computer, embedded code for the microcontrollers and the test equipment we used on the ground.

The payload flew from NASA Wallops Flight Facility in 2025 and **met its minimum success criteria**.

## ATLAS

ATLAS, the Advanced Three-Dimensional LiDAR Apparatus for Space, is a 3D scanner for the outside of a spacecraft. The idea is to model a vehicle's outer shell in flight and find structural damage. It uses an infrared time-of-flight sensor, a MEMS mirror and a rotating mirror assembly that extends from the rocket at apogee.

## What I did

- Designed the flight computer in KiCad: radio, motor control, redundant power and battery management. Its traces are the circuit drawn in this site's opening animation.
- Wrote the embedded code for the payload's microcontrollers.
- Coordinated the electrical design with the mechanical and software teams, and ran design reviews and tests.
- Built the [Mini Chris Box](/projects/mini-chris-box/), a programmable power supply and logger for testing the payload on the ground.

This followed [RockSat-X 2024](/projects/nasa-rocksat-2024/), where I led the flight software.
