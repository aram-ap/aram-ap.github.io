---
title: DareDevil
summary: Wearable obstacle detection for people who are blind or visually impaired. A chest-worn depth camera finds obstacles, and two wrist bracelets vibrate to show where they are.
year: "2026"
role: Product owner
team: Team of four
stack: [Python, NumPy, C++, Jetson Orin Nano, ESP32-C3, Intel RealSense, KiCad, Fusion]
order: 1
status: complete
links:
  - { label: GitHub, url: "https://github.com/aram-ap/daredevil" }
cover: ./img/dd-exploded.png
coverAlt: Exploded 3D model of the wrist module enclosure, showing the circuit board between the base and the lid
---

A depth camera on a chest harness finds obstacles within 2 m. Two wrist bracelets vibrate to show which side each obstacle is on and how close it is. The whole system is self-powered and runs without a network connection or a phone.

I came up with the idea, formed the team and was product owner. I designed the electronics and the mechanical parts, and helped write the embedded software. DareDevil reached release 1.0, with an installation guide, a user guide and a design document.

## How it works

```
D435i depth + IMU --> Jetson: remove floor and own hands --> left / center / right distance
   --> confirm over 3 frames --> distance to strength (0% past 2 m, 100% at 0.35 m)
   --> Wi-Fi (UDP 5005) --> left bracelet:  outer motors = left,  inner motors = ahead
                        --> right bracelet: outer motors = right, inner motors = ahead
```

- **Sensing:** an Intel RealSense D435i gives depth and motion data. The Jetson removes the floor and the wearer's own hands, then measures the nearest obstacle to the left, ahead and to the right.
- **Strength:** vibration starts at 2 m and reaches full strength at 0.35 m. An obstacle has to appear in three frames in a row before the motors react, so noise doesn't cause false alarms.
- **Link:** the Jetson runs its own Wi-Fi hotspot and sends a small framed binary message over UDP, checked with CRC-8.
- **Fail-safe:** if a bracelet hears nothing for 0.5 s, it stops its motors and plays a "link lost" pattern, so silence is never mistaken for a clear path.

## Hardware

Each bracelet is a Seeed XIAO ESP32-C3 on a custom wrist-module board I designed in KiCad, with a battery and four vibration motor drivers, in an enclosure designed in Fusion.

![3D model of the closed wrist module enclosure](./img/dd-enclosure.png)

## Software and testing

- Jetson side in Python 3 and NumPy, started at power-up by a systemd service.
- Bracelet firmware in C++ with the Arduino framework and PlatformIO.
- Python tests with pytest, firmware tests with Unity on the host. Recorded depth clips can be replayed through the live pipeline, so changes are tested on real data without the hardware.
