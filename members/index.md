---
layout: page
title: New members
lead: Congratulations on joining Pi Sigma Alpha. Here is what happens between your acceptance and commencement.
description: What new Pi Sigma Alpha members at Cal State Fullerton need to know about dues, the induction banquet, cords and the charm or pin.
---

## 1. Pay your dues

Membership is {{ site.fee_total }} in total and covers lifetime membership.

- **Local chapter dues, {{ site.fee_local }}:** payment instructions are in your welcome email. Local dues must be paid before your application is processed.
- **National dues, {{ site.fee_national }}:** after acceptance and local dues payment, pay directly to Pi Sigma Alpha through its online portal.

## 2. Come to the induction banquet

{% assign cycle = site.data.cycle %}{% if cycle.banquet.date and cycle.banquet.date != "" %}The {{ cycle.term | split: " " | last }} banquet is on **{{ cycle.banquet.date | date: "%A, %B %-d, %Y" }}**{% if cycle.banquet.time != "" %}, {{ cycle.banquet.time }}{% endif %}{% if cycle.banquet.place != "" %}, at {{ cycle.banquet.place }}{% endif %}. {{ cycle.banquet.note }}{% else %}The chapter holds its induction banquet at the end of each spring semester. The date and place will be posted here and on the [home page](/#upcoming).{% endif %}

New chapter members receive their graduation cords and charm or pin at the banquet.

## 3. Can't make the banquet?

The chapter advisor will email you with instructions on how to pick up your items after the event.

## 4. Get involved

- Join discussions, guest lectures, community service and networking events.
- Help with the annual Royce Symposium, the University Town Hall and other campus activities.
- Serve as a chapter officer for leadership experience.
- See what the national office offers on the [member benefits page](https://pisigmaalpha.org/member-benefits/) and the [chapter programs page](https://pisigmaalpha.org/chapter-programs-students/).
