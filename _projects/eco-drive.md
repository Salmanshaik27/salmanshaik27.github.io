---
layout: project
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
role: Team member, team of five
findings:
- Published in the journal IJSREM.
- Supports UN Sustainable Development Goals 11 (sustainable cities) and 13 (climate action).
steps:
- title: Automatic trip tracking
  text: GPS, accelerometer data and Android's activity recognition detect whether a trip was by car, bus, bike or on foot, with minimal input from the user.
- title: Emissions per trip
  text: Emission factors turn mode, distance and duration into a carbon footprint, compared with regional and global averages.
- title: Gamification
  text: Points and badges for greener choices, and a leaderboard to make sustainable travel competitive.
- title: Community
  text: Users form groups and work together to reduce their combined emissions.
- title: Privacy and security
  text: OAuth 2.0, SSL and JWT protect personal data.
sources:
- name: 'United Nations: Sustainable Development Goals 11 (sustainable cities) and 13 (climate action)'
  url: https://sdgs.un.org/goals
related:
- /work/hslu-dining-research/
- /work/smart-waste-management/
- /work/change-management-digital-transformation/
stat: 5 steps
stat_label: from phone sensors to greener commuting, published in IJSREM
tone: '#1E5C4A'
takeaways:
- A gamified app that tracks the carbon footprint of daily travel
- Detects travel mode automatically and rewards greener choices
- Built with React Native and Firebase, published in IJSREM
---
## What I did

I was part of a team of five that designed Eco Drive as our final-year capstone project in Computer Science and Engineering (IoT) at Presidency University in Bengaluru. Together we turned a behaviour problem, people not knowing the climate impact of how they travel, into a working app, and published it in the International Journal of Scientific Research in Engineering and Management (IJSREM).

## The problem

Transport is one of the biggest sources of carbon emissions in cities, and most of it comes from everyday trips. Most people underestimate the climate impact of their daily travel, and the tools meant to help them ask too much. Existing carbon calculators expect users to enter every trip by hand, so people stop after a few days.

People often know they should travel greener. They just do not see the impact, and nothing rewards them for changing. We wanted to know whether technology could close the gap between **knowing** and **doing**.

## What we set out to do

- **Track trips automatically**, so users do not have to type anything in.
- **Show the real impact** of every trip as a carbon footprint people can understand.
- **Make greener travel rewarding** through game elements like points, badges and leaderboards.
- **Make it social**, so friends and communities can reduce their emissions together.
- **Protect personal data**, because location data is sensitive.

## How Eco Drive works

{% include diagrams/ecodrive-flow.html %}

1. **It detects trips automatically.** GPS, the accelerometer and Android's activity recognition tell whether a trip was made by car, bus, bike or on foot, so users barely need to type anything.
2. **It turns each trip into emissions.** Emission factors convert travel mode, distance and duration into a carbon footprint, and the app compares it with regional and global averages, so users can see their own contribution.
3. **It rewards greener choices.** Points and badges for walking, cycling, public transport or car pooling, and leaderboards that make sustainable travel competitive.
4. **It makes change social.** Users form community groups and work towards shared reduction goals.
5. **It protects personal data.** Sign-in uses OAuth 2.0 with Firebase Authentication, and data travels over SSL with JWT-based sessions.

## How we built it

| Layer | What we used |
| --- | --- |
| Mobile app | React Native, so the app runs on both Android and iOS |
| Backend and database | Firebase |
| Trip detection | GPS, accelerometer and Android activity recognition |
| Carbon calculation | Emission factors per travel mode, distance and duration |
| Security | OAuth 2.0, Firebase Authentication, SSL and JWT |

> The design principle: **information alone rarely changes behaviour**. Making the better choice visible, rewarding and social works better.
{: .key}

## What it supports

Eco Drive supports two of the UN Sustainable Development Goals: Goal 11, sustainable cities and communities, and Goal 13, climate action. Every trip someone moves from the car to a bike, a bus or a shared ride makes a small difference, and an app that makes that choice fun can multiply it across a whole community.

## Why this matters beyond the app

Eco Drive is a small version of a big business question: how do you change behaviour, not just inform people? It is the same problem I later met in two very different settings: students who value sustainable food but buy on price ([dining research](/work/hslu-dining-research/)), and employees who keep old manual steps alongside a new system ([change management](/work/change-management-digital-transformation/)). In all three, the answer starts with making the desired behaviour **easier and more rewarding** than the old one.

## What I took from it

How to turn a behaviour problem into product features, how to design around privacy from the start and how to write research for publication.
