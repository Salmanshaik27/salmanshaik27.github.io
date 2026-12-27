---
layout: project
description: "Eco Drive is a mobile app that detects how you travel, calculates the carbon footprint of each trip and rewards greener choices. Published in IJSREM."
title: 'Eco Drive: gamified carbon footprint tracking'
date: '2025-05-06'
kind: B.Tech capstone project
status: Completed
summary: A mobile app that detects how people travel, calculates the carbon emissions of every trip, and uses points, badges, leaderboards and community challenges to nudge them towards greener commuting.
cover: /assets/img/cover-eco-drive.png
tags:
- Technology
- Sustainability
- Product design
question: How can technology help people close the gap between climate awareness and their daily travel habits?
data: Trip data from smartphone sensors, emission factors per travel mode
tools: React Native, Firebase, GPS and motion sensors, Android activity recognition, OAuth 2.0 and JWT
time: Final-year capstone, Presidency University, 2025
role: Team lead, team of five
sources:
- name: 'United Nations: Sustainable Development Goals 11 (sustainable cities) and 13 (climate action)'
  url: https://sdgs.un.org/goals
related:
- /work/hslu-dining-research/
- /work/smart-waste-management/
- /work/change-management-digital-transformation/
stat: "Published in IJSREM"
stat_label: "Gamified carbon footprint tracking app"
tone: '#1E5C4A'
takeaways:
- A gamified app that tracks the carbon footprint of daily travel
- Detects travel mode automatically and rewards greener choices
- Built with React Native and Firebase, published in IJSREM
---
## The problem

Transport is one of the biggest sources of carbon emissions in cities, and most of it comes from everyday trips. Existing carbon calculators expect users to enter every trip by hand, so people stop after a few days.

People often know they should travel greener. They just don't see the impact, and nothing rewards them for changing. We wanted to know whether technology could close the gap between knowing and doing.

## How Eco Drive works

{% include diagrams/ecodrive-flow.html %}

1. **It detects trips automatically.** GPS, the accelerometer and Android's activity recognition tell whether a trip was made by car, bus, bike or on foot.
2. **It turns each trip into emissions.** The app calculates the carbon footprint and compares it with regional and global averages.
3. **It rewards greener choices.** Users get points and badges for walking, cycling, public transport or car pooling, and leaderboards make it competitive.
4. **It makes change social.** Users form groups and work towards shared reduction goals.
5. **It protects personal data**, because location data is sensitive.

## How we built it

| Part | What we used |
| --- | --- |
| Mobile app | React Native, so the app runs on both Android and iOS |
| Backend and database | Firebase |
| Trip detection | GPS, accelerometer and Android activity recognition |
| Carbon calculation | Emission factors per travel mode, distance and duration |
| Security | OAuth 2.0, Firebase Authentication, SSL and JWT |

## What I did

- Led the team of five through our final-year capstone in Computer Science and Engineering (IoT) at Presidency University in Bengaluru.
- Developed the concept for a mobility app that detects how a trip was made, calculates its carbon footprint and rewards greener choices.

## The result

We published the project in the International Journal of Scientific Research in Engineering and Management (IJSREM) in 2025. It supports two UN Sustainable Development Goals, sustainable cities (11) and climate action (13).

## What I learned

> Information alone rarely changes behaviour. Making the better choice visible, rewarding and social works better.
{: .key}

I met the same problem later in two very different settings. Students value sustainable food but buy on price ([dining research](/work/hslu-dining-research/)), and employees keep old manual steps next to a new system ([change management](/work/change-management-digital-transformation/)). In all three the new way has to be easier than the old one.
