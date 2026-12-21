---
title: RockSat-X 2024
summary: Lead software engineer for a three-capsule NASA RockSat-X payload, launched on a sounding rocket from Wallops Flight Facility to over 150 km.
year: "2024"
role: Lead software engineer
team: Software team of eight
stack: [C++, Arduino, Python, Embedded systems, Telemetry]
order: 4
status: complete
links:
  - { label: GitHub, url: "https://github.com/aram-ap/COCRockSatX2024" }
  - { label: NASA RockSat-X, url: "https://www.nasa.gov/wallops/stem/rocksatx/" }
cover: ./img/rsx24_launch.jpeg
coverAlt: The sounding rocket lifting off before dawn at Wallops
---

At 19, I led the software team for our college's RockSat-X payload. It flew on a NASA Terrier-Improved Malemute sounding rocket from Wallops Flight Facility, reaching over 150 km, with three capsules designed to deploy and collect atmospheric data.

I designed and wrote the flight software, worked closely with the hardware team, and led a software team of eight while balancing it with my classes.

![The payload: three capsules around a central structure](./img/rsx24_payload.jpeg)

## Flight software

- Real-time data collection from sulfur dioxide sensors, accelerometers and altimeters, with radio telemetry to the ground.
- Fault detection and recovery, so one failing sensor or capsule couldn't stop the rest.
- Autonomous experiment control and logging for the whole flight.
- Simulations to test the software before it ever saw hardware.

![One of the three capsules, open, with its electronics inside](./img/rsx24_capsule.jpg)

![A sample of logged capsule data: one JSON line per reading with sulfur dioxide, humidity, temperature and pressure](./img/rsx24_data.png)

## Leading the team

- Set coding standards, code review and a testing process that caught problems before integration.
- Used a short, regular planning cycle to keep to NASA's schedule.
- Worked alongside NASA engineers at Wallops during integration and testing.

![Our team with the integrated payload at Wallops](./img/rsx24_integrated.jpg)

![A NASA hangar at Wallops Flight Facility, with a sounding rocket mounted on the wall](./img/rsx24_wallops.jpg)

## Testing

Every part went through power, vibration and software stress tests before flight.

![The rocket section being prepared for vibration testing, with the experiments exposed at the bottom](./img/rsx24_testing.jpg)

![Right after the first power test. We passed.](./img/rsx24_post_test.jpg)

## Launch and results

The rocket launched at about 5 in the morning. One of the three capsules deployed, but the radio antennas broke during launch, so we couldn't collect its data. It was disappointing, and it taught me more about designing for failure than anything that went right. I took those lessons into [RockSat-X 2025](/projects/nasa-rocksat-2025/).

![NASA Wallops' post about the RockSat-X experiments, with a photo of me working on our payload](./img/rsx24_twitter.jpeg)
