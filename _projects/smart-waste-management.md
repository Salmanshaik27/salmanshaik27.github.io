---
layout: project
title: Smart Waste Management System
date: '2025-04-01'
kind: B.Tech capstone project
status: Completed
summary: An automated dustbin that sorts waste into biodegradable, non-biodegradable and recyclable, opens its lid hands-free, closes itself when it rains and warns when it is full. I led the team of five that built it and published it in IJSAT.
cover: /assets/img/cover-smart-waste.png
tags:
- Technology
- IoT
- Team lead
question: How can a low-cost smart bin make waste collection cleaner and sorting easier for towns and cities?
data: A working prototype built and tested by our team
tools: Arduino, IR sensors, proximity switch, raindrop sensor, servo motor, stepper motor and driver, buzzer, 18650 Li-Ion batteries
time: Final-year capstone, Presidency University, 2025
role: Team lead, team of five
steps:
- title: It sees you coming
  text: A proximity switch detects someone approaching and a servo motor opens the lid, so nobody has to touch the bin.
- title: It sorts the waste
  text: A stepper motor with IR-based sorting moves the waste into biodegradable, non-biodegradable and recyclable sections.
- title: It knows when it is full
  text: IR sensors measure the fill level and a buzzer sounds once the bin reaches its limit, so it can be emptied before it overflows.
- title: It reacts to the weather
  text: A raindrop sensor closes the lid when it rains, keeping the waste dry.
- title: It runs on its own power
  text: Rechargeable 18650 Li-Ion batteries keep the system running with low power use.
sources:
- name: 'Raga Manasa, Vamsi Reddy, Sai Shashank, Abhinay Reddy, Shaik Salman and Anandaraj S P (2025): Smart Waste Management System, International Journal on Science and Technology (IJSAT), Vol. 16, Issue 2'
  url: https://www.ijsat.org/papers/2025/2/4668.pdf
related:
- /work/eco-drive/
- /work/hslu-dining-research/
stat: "Published in IJSAT"
stat_label: "IoT smart bin, built by a team of five I led"
tone: '#2F3E5C'
takeaways:
- I led a team of five from the idea to a working smart bin and a published paper
- The bin sorts waste three ways, opens hands-free, closes in the rain and warns when full
- Published in IJSAT, Volume 16, Issue 2, 2025
---
## What I did

I led a team of five through our final-year capstone project in Computer Science and Engineering (IoT) at Presidency University in Bengaluru. I split the work across research, project planning, building the prototype and presenting it, kept the team on schedule and took the project from the first idea to a working prototype and a paper published in the International Journal on Science and Technology (IJSAT), Volume 16, Issue 2, 2025.

## The problem

Cities and smaller towns in India are growing faster than their waste systems. Population growth and unplanned urbanisation mean more waste every year, while collection still works the traditional way: trucks follow fixed routes and empty bins whether they are full or not. The result is overflowing dustbins, bad smells, unhygienic streets and a real risk of disease. On top of that, waste is usually thrown away mixed, so less of it gets recycled and more of it ends up in landfill.

## What we set out to do

- **Automate collection, sorting and monitoring**, so less human work is needed and bins do not overflow.
- **Sort waste at the source** into biodegradable, non-biodegradable and recyclable, to make recycling easier and reduce landfill.
- **Keep it hygienic** with a hands-free lid, and keep the waste dry with a lid that reacts to rain.
- **Warn when a bin is full**, so collection teams only come when they are needed.
- **Keep it affordable**, so it works for villages and towns and not only for big cities.

## How it works

The bin is built around an Arduino microcontroller that acts as its brain and connects all the sensors and motors.

| Part | What it does |
| --- | --- |
| Proximity switch | Detects when someone walks up to the bin |
| Servo motor | Opens and closes the lid, so nobody has to touch it |
| IR sensors | Measure how full the bin is and support the sorting |
| Stepper motor and driver | Move the sorting mechanism into the right section |
| Raindrop sensor | Detects rain and closes the lid to keep the waste dry |
| Buzzer | Sounds when the bin is full or needs maintenance |
| 18650 Li-Ion batteries | Power the whole system with low energy use |

1. **Someone walks up.** The proximity switch notices them and the servo opens the lid.
2. **The waste is sorted.** The stepper motor and IR-based sorting move it into the biodegradable, non-biodegradable or recyclable section.
3. **The bin keeps track.** IR sensors measure the fill level. When it reaches its limit, the buzzer goes off, so the bin can be emptied before it overflows.
4. **The weather is handled.** If it starts to rain, the raindrop sensor closes the lid on its own.

We built it in a modular way, so each part can be tested, replaced or upgraded on its own.

## What it achieved

The prototype worked as planned. It measured how full the bin was, sounded an alert when it reached its limit, opened and closed the lid automatically, closed itself in the rain and sorted waste into three categories. Because it runs on rechargeable batteries with low power use, it does not need a fixed power connection.

> The bigger idea: if sorting starts at the bin and bins report when they are full, a town can collect less often, recycle more and keep its streets cleaner.
{: .key}

## What comes next

In the paper we described two next steps. The first is connecting the bin to the internet and the cloud, so collection teams can see which bins are full and plan their routes instead of driving to every bin. The second is more advanced sorting, so the bin can tell apart even more types of waste.

## What I took from it

How to lead a team, split the work so everyone owns a part and keep a technical project moving until it is finished and published. It is also where my interest in sustainability and in the business side of technology started. A good product is not enough on its own: it has to be affordable, easy to use and fit how people actually live.
