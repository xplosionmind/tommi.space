---
date: 2026-11-25T16:38:34+01:00
updated: 2026-12-07T17:18:56+01:00
tags: [XPUB]
permalink: /eliza/
description: E.L.I.Z.A. is the abbreviation of *Ephemeral Library of Items Zealously Assembled*, an interactive installation I conceived for the [XPUB <cite>Try Out Night</cite> 2026](https://pzwiki.wdka.nl/mediadesign/Calendars:XPUB/XPUB_Calendar/30-11-2026_-Event_3), as part of the research for [my graduation project](https://tommi.space/xpp/). Concretely, it consists of a *temporary* library of things, whose collection is made of items the public can both donate and loan. It is also made of a digital component, [a rudimentary Web application](https://git.xpub.nl/tommi/eliza) I developed with the purpose of managing items and tracking loans. The software is hosted on a workstation computer that sits just next to the wooden structure of the installation itself.
---
{{ description }}

<div class=flex>
	<a class='yellow button' href=https://eliza.pan.rent/ target=_blank>Visit the app</a>
</div>

## Introduction

Is individual ownership a necessary condition for the items we use? How much usage of a product justifies its purchase for exclusive belonging?

A Library of Things questions the dogma of private property by **nurturing communal ownership** of tools, devices, or any kind of object that we do not utilise *continuously*, and that we can share with others.

E.L.I.Z.A. is an *Ephemeral Library of Items Zealously Assembled*. It is conceived to toy with the notion of personal ownership by creating a fleeting parenthesis of collective property over what was previously *someone else’s*, and that *may or may not* return in the hands of the original owner, whoever they were.

You are welcome to loan any item in E.L.I.Z.A.’s collection for free by scanning the QR code next to it, but you can keep it only for a limited timespan, until the end of the Try Out Night. While you roam around with the object you loaned, try to answer the following questions:

- which one(s) of your belongings would you be willing to share with others?
- what is preventing you from sharing things you would keep only for yourself?
- what items would you need or use, but you don’t own? Why is that so?

Please answer these questions by filling out the form whose link appears when you return an item, or simply scan the QR code below.

## Meta

ELIZA was the name of one of the very first chatbots in the history of computers, developed by Joseph Weizenbaum from 1964 to 1967. This installation has absolutely *nothing* to do with a chatbot, nor with the original ELIZA. The name of this temporary library of things is meant to mock the techno-optimist obsession of the IT industry, that wants to keep us hypnotised believing that all real world problems can be addressed with virtual solutions.

We must bring <q>the cloud</q> back in our reach, and tackle the intrinsic political nature of technology. I believe the first step to pursue this ambitious goal is to highlight the material dimension of the digital tools we use, to bring to surface the *hardware* behind the *software*. It is for this reason that E.L.I.Z.A. takes the form of a wooden structure with the shape of a human-size computer case. The items that make its collection are stored inside the structure, and their information is saved in the computer that you see inside of it. The wooden construction is exactly a 6:1 replica of the computer workstation.

The digital tool to track items and their loans is a Web application developed in JavaScript, HTML, and CSS, taking advantage of express.js framework in the backend.

The webapp is served on `eliza.pan.rent`, a domain name inspired by Jonathan Larson’s Rent (1996). One of the first acts of the musical recites <q>everything is rent!</q>, <q>everything</q> translates to <q>pan</q> in Greek, thus `pan.rent`.

## Citations

> <q>But will not people find it to their interest to take more than they need?</q> Certainly not. To-day, for example, no one thinks it worth while when he wants one seat in a tram, to take three tickets and keep two places empty. It will be just the same in the case of all products. A person will take from the communal storehouse precisely as much as he needs, no more. No one will have any interest in taking more than he wants in order to sell the surplus to others, since all these others can satisfy their needs whenever they please. Money will have no value. Our meaning is that at the outset, in the first days of communist society, products will probably be distributed in accordance with the amount of work done by the applicant; at a later stage, however, they will simply be supplied according to the needs of the comrades.

— N. Bukharin and E. Preobrazhensky, <cite>[Communism and the Dictatorship of the Proletariat](https://www.marxists.org/archive/bukharin/works/1920/abc/03.htm)</cite> (1919), in Massimo Salvadori’s <cite>Modern Socialism</cite>

---

> In our view, we cannot simply say, <q>No commons without community.</q> We must also say, <q>No commons without economy,</q> in the sense of *οἰκονομία*, i.e., the reproduction of human beings within the social and natural household. Hence, reinventing the commons is linked to the reinvention of the communal and a commons-based economy.

— Maria Mies and Veronika Bennholdt-Thomsen, <cite>[The Subsistence Perspective](https://www.bloomsbury.com/uk/subsistence-perspective-9781856497763/)</cite> (1999)

---

> From the free software movement to the solidarity economy movement, a whole world of new social relations is coming into existence based on the principle of communal sharing, sustained by the realization that capitalism has only more work in store for us, more wars, more misery and divisions. Indeed, at a time of permanent crisis and constant assaults on our jobs, wages, and social spaces, the construction of commons is becoming a necessary means of survival.  
> …  
> We must stress, however, that the commoning initiatives we see proliferating around us—‘time banks,’ urban gardens, community-supported agriculture, food co-ops, local currencies, Creative Commons licenses, bartering practices, information sharing—are more than dikes against the neoliberal assault on our livelihood. They are experiments in selfprovisioning and the seeds of an alternative mode of production in the making.

— Silvia Federici and George Caffentzis, <cite>Commons against and beyond Capitalism</cite>, in <cite>[Re-enchanting the World – Feminism and the Politics of the Commons](https://pmpress.org/product/re-enchanting-the-world-feminism-and-the-politics-of-the-commons)</cite> (2019)

## Creation process and reasoning

By bringing E.L.I.Z.A. at the Try Out Night, I intended to achieve three goals.

- Observe how the public relates to a *temporary* library of things, what their reflections are, and do so in a playful and engaging way.
- Receive general feedback concerning the items that people would be interested in borrowing, and what type of objects people want to keep for themselves instead.
- Use the wooden structure and the computer inside of it to exhibit the duality of the material objects in the structure and their digital representation in the computer.

To accomplish these purposes, I asked friends and everyone in XPUB to bring an object, be it *useful* or *silly*. Using the [Web application](#E.L.I.Z.A.%20Web%20App), people could both add to and borrow from the E.L.I.Z.A. collection. During their whole stay at the Try Out Night, I warmly invited participants to reflect on the questions highlighted above, and to write their thoughts on a feedback form.

### E.L.I.Z.A. Web App

A digital interface was *not* necessary at all for the effectiveness of E.L.I.Z.A. during the Try Out Night. On the contrary, I expected it would add avoidable friction. Still, I intentionally added a digital component to E.L.I.Z.A. specifically because my broader project wishes to use a Library of Things and the software that manages it as a way to critically approach and learn about digital technology and its materiality.

None of the [software solutions I previously researched](Tool%20Library%20software.md) seemed suited for the purpose I had in mind, mostly because they were overly complex or hard to self-host. Therefore, I coded a little Web application myself.

I stored a record of each object in an SQLite database, that was read by the express.js backend and displayed as an item of E.L.I.Z.A. in the frontend, together with a generated QR code that was ready to be printed. Through the Web app interface, the public was able to loan any available (currently present in E.L.I.Z.A.) item by either scanning its QR code or selecting it from a list.

I was very curious to experiment with QR codes, since encoding information inside them opens many potential avenues of exploration. In this specific case, the Web app merely encoded in a QR the string of an URL that linked to the ID number of an item, e.g. `https://eliza.pan.rent/label/?item=1`

Originally, the plan was to allow participants to contribute an item *during* the Try Out Night and print the newly added object’s label via a thermal printer. Unfortunately, the configuration of the latter was not successful because of driver compatibility issues. Labels of items added before the beginning Try Out Night were printed by me on a regular printer. Objects added later did not have a label, and they could be borrowed only by selecting the item from a list.

The whole Web application was (and still is) publicly available, so that everyone could see the status which items were on loan, through the dashboard in the homepage. I projected it on the back of the E.L.I.Z.A. sign, so that people could see it at a glance, without having to visit the website.

<figure>
	<img src=/assets/eliza-dashboard.jpg alt='Tommi explaining how E.L.I.Z.A. works to two attendees.'>
</figure>

### Computer-Casa, version 2

![Version 2](Computer-Casa.md#Version%202)

## Feedback and reflections

I consider E.L.I.Z.A. and the Try Out Night a success, because it gave me perspective and insight on the effectiveness and the form of my project. Nevertheless, this was beyond my three core initial aims, because I believe that the project was mostly a failure in those terms.

Firstly, proposing an interactive installation that asks the public to borrow and engage with the objects throughout the evening adds yet another thought on their mind. Thus, they were not able to fully focus and truly reflect on the questions I asked. The main mistake I made was asking for feedback by voice and through [a dedicated form](https://tommi.space/eliza/feedback), and not including a kind of informative contribution by the public *within* the project itself. I also felt bad insisting that participants should give feedback, so I rarely mentioned it, and I counted on the form link being shared at the end of a loan. This led to people postponing filling out the feedback form, and in the end *nobody* submitted it.

<figure>
	<img src=/assets/eliza-feedback-form-no-responses.png alt='A screenshot of the feedback form with no replies.'>
</figure>

E.L.I.Z.A. ended up containing 21 objects, whose record got completely erased because I accidentally deleted the database the day after the Try Out Night. They were unnecessarily numerous, and the experiment would have still worked with half the item, potentially even better.

Furthermore, I noticed how the public of the Try Out Night is radically different from my target audience. To most people, the digital aspect and the digital-physical metaphor appeared to be so obvious that it was clearly the less interesting part of the project. On the other hand, I believe that in less informed and digitally-aware crowds de-constructing the inner workings of the technical components would be a central, pivotal aspect. As I originally expected, using the Web application resulted to be more of a hindrance in this situation.

Overall, I believe that E.L.I.Z.A. was an experiment too big and complex to be effective among the dozen other projects of my classmates, in the very brief timespan of the Try Out Night.

I should have focused on one very specific question I wanted to approach, and build the whole installation/experience around it. Still, I believe I could not have done differently, because I definitely did not have such question at the time, and I am forming it only now.