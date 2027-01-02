---
title: 'EcoOffice'
description: "A system that watches office electricity use and checks how comfortable the room feels."
publishDate: 'Sep 01 2024'
isFeatured: true
facts:
    - 'It keeps an eye on the temperature, humidity, and electricity use in an office room.'
    - 'It turns those readings into simple ratings: how comfortable the room feels and how much power is being wasted.'
    - 'Readings are saved every second and shown on a dashboard and in a spreadsheet.'
    - 'There is a small screen on the device, and you can set it up from your phone.'
    - 'This was part of my final project for college.'
---

EcoOffice is a cousin of my other projects, Selene and FlowPoint. It was part of my final project and report for college, and it uses the same basic crew: a temperature and humidity sensor, an electricity sensor, and a small board to connect everything.

At first, I wanted to add a switch so the system could cut power to a socket by itself. Then I thought about it again and realised that switching off one socket on a wall extension would probably kill power to everything plugged into it. Not a great idea, so I left the control part out.

The project started with the sensors sending readings to an online service called Blynk. Later, when I got my hands on a borrowed server, I changed how the readings travel so I could keep the data myself. I also added a place to store every reading as it comes in each second. It is still one of the projects I am proud of.
