# LabReady Pro: month-one social plan (8 Dec 2026 – 8 Jan 2027)

One month of LinkedIn, Facebook and YouTube posts built around the competency walkthrough (https://www.youtube.com/watch?v=khGhfUJsmGI) and the free 60-day pilot (https://labreadypro.com/competency/).

**Nothing here is scheduled or published.** Each post is ready to paste. Approve, edit or drop posts in the PR, then schedule them yourself or ask Claude to load them into a scheduler as drafts.

## What the data says (pulled 5 Dec 2026)

| Source | What it shows | What the plan does about it |
|---|---|---|
| vidIQ, channel FlowMax + VeyraMax (27 subscribers, 24 videos) | Shorts outperform long-form by a wide margin. The top Shorts have 1,384, 216 and 126 views; no long-form video has more than 13. | YouTube effort goes into **8 Shorts cut from the competency video**, each pointing back to the full walkthrough and the pilot. |
| vidIQ, the two lab Shorts from 29 Nov | "What Your Lab Results Actually Mean" (18 views, breakout score 1.24, the only video on the channel with one) and "3 Mistakes I Keep Seeing in Lab Improvement Projects" (11 views) beat the non-lab Shorts posted the same day (7 and 1). | Lab topics have a pulse even on a mixed channel. Shorts lead with a lab pain in the first two seconds. |
| vidIQ, the competency video (public 3 Dec) | 1 view after two days. It needs traffic sent to it; the channel won't carry it alone. | Every post links to the landing page, which plays the video. The Shorts send viewers to the full video. |
| HubSpot social analytics | **Not available.** HubSpot refuses social reads for this account ("you need access to additional permissions"). | No past LinkedIn/Facebook post data was used. To fix: in HubSpot, give your user the Social permission (Settings › Users & Teams › your user › Marketing › Social) and connect the LinkedIn profile and Facebook Page under Marketing › Social. Then this plan can be re-ranked on real engagement after week 2. |

Caveat: the YouTube numbers are small, so these are directions, not proof. Week 2 has a check-in to adjust.

## Cadence and mix

| Platform | Per week | Days (your time zone) | Why |
|---|---|---|---|
| LinkedIn, Elie's personal profile | 3 | Tue, Wed, Thu, around 8 AM | Lab managers and directors are here; personal profiles reach further than company pages. |
| Facebook Page | 2 | Tue and Fri, around noon | Bench techs and MLS groups; native video and free tools work best. |
| YouTube Shorts | 2 | Mon and Thu | The format that already works on the channel. |

Mix across the month: about 40% teaching (six methods, inspection prep), 25% product clips, 15% free tools, 10% founder story, 10% direct pilot ask. The two holiday weeks are lighter on purpose; January opens with "plan this year's competencies," when supervisors actually start that work.

## Tracked links

Every post uses the landing page with UTM tags. The landing page saves `utm_source:utm_campaign` into `labready_pilot_requests.source`, so leads from this month show up as `linkedin:competency-m1`, `facebook:competency-m1` or `youtube:competency-m1`. `utm_content` carries the post ID for web analytics.

```
https://labreadypro.com/competency/?utm_source=linkedin&utm_medium=social&utm_campaign=competency-m1&utm_content=LI-01
https://labreadypro.com/competency/?utm_source=facebook&utm_medium=social&utm_campaign=competency-m1&utm_content=FB-01
https://labreadypro.com/competency/?utm_source=youtube&utm_medium=shorts&utm_campaign=competency-m1&utm_content=YT-01
```

Change only the source and the post ID. Free-tool links go straight to the tool:

- Competency record: https://labreadypro.com/labready/forms/competency-record.html
- QC failure checklist: https://labreadypro.com/labready/resources/qc-failure-checklist.html
- Demo lab: https://labreadypro.com/labready/app/

## Calendar

| Date | LinkedIn | Facebook | YouTube Short |
|---|---|---|---|
| Mon 8 Dec | | | YT-01 Spreadsheet hook |
| Tue 9 Dec | LI-01 Launch post (from `../youtube-competency-automation/social-posts.md`) | FB-01 Video launch (same file) | |
| Wed 10 Dec | LI-02 The six methods, plainly | | |
| Thu 11 Dec | LI-03 "Who's overdue?" | | YT-02 Six methods in 30 seconds |
| Fri 12 Dec | | FB-02 Free competency record | |
| Mon 15 Dec | | | YT-03 Schedule in bulk |
| Tue 16 Dec | LI-04 New hires: twice in year one | FB-03 Poll: hardest method | |
| Wed 17 Dec | LI-05 Founder story | | |
| Thu 18 Dec | LI-06 Quiz links for problem solving | | YT-04 Quiz link → method 6 |
| Fri 19 Dec | | FB-04 Short clip: sign and lock | |
| Mon 22 Dec | | | YT-05 Sign and lock |
| Tue 23 Dec | LI-07 Holiday staffing and competency | FB-05 Thank-you to the night shift | |
| Mon 29 Dec | | | YT-06 Weekly reminders |
| Tue 30 Dec | LI-08 Year-end inspection-readiness check | | |
| Fri 2 Jan | | FB-06 New year, new competency cycle | |
| Mon 5 Jan | | | YT-07 Inspection packet in one click |
| Tue 6 Jan | LI-09 Plan this year's competencies in one afternoon | FB-07 QC failure checklist | |
| Wed 7 Jan | LI-10 Founding-lab offer | | |
| Thu 8 Jan | LI-11 Ask: what should the next video cover? | FB-08 Pilot offer | YT-08 Recap + pilot |

Totals: 11 LinkedIn, 8 Facebook, 8 Shorts. LI-01 and FB-01 already exist; everything else is new below.

## Week 2 check-in (Fri 19 Dec)

1. Supabase › `labready_pilot_requests`: count rows where `source` ends in `competency-m1`, by source.
2. vidIQ: views on YT-01 to YT-04 and on the full video. If one Short clearly beats the rest, cut a second version of that topic for week 4.
3. LinkedIn: which of LI-02 to LI-06 got the most comments. Do more of that format in January.
4. If HubSpot social access is fixed by then, re-rank with real engagement.

---

## LinkedIn

Post from Elie's personal profile. Put the link in the **first comment**, never in the post. Hashtags: 3 to 5 at the end.

### LI-01 · Tue 9 Dec · Launch

Use the LinkedIn post in `../youtube-competency-automation/social-posts.md` as written, with `utm_campaign=competency-m1&utm_content=LI-01` in the first-comment link.

### LI-02 · Wed 10 Dec · The six methods, plainly

```
Every person, on every test system, needs six things documented for competency:

1. Direct observation of routine testing
2. Monitoring how results are recorded and reported
3. Review of worksheets, QC records and maintenance records
4. Direct observation of maintenance and function checks
5. Testing previously analysed or blind samples
6. Problem solving

Simple list. Hard to keep up with.

Eight techs on three test systems is already dozens of records a year, each with evidence, dates and signatures. That's why competency season turns into a chase.

The fix isn't working harder. It's having one place where every method, for every person, shows done or not done at a glance.

How does your lab track the six today: paper, spreadsheet or software?

#LabManagement #ClinicalLaboratory #MedicalLaboratoryScience #LabQuality
```

First comment:

```
I made a free six-method competency record you can print or fill in: https://labreadypro.com/labready/forms/competency-record.html
(Always check against your own accreditor's requirements.)
```

### LI-03 · Thu 11 Dec · "Who's overdue?"

```
"Who's overdue for competency?"

In most labs, answering that takes an afternoon: open a dozen files, cross-check dates, ask around.

It should take five seconds.

One dashboard. Every open assessment. Overdue at the top in red. Due in 30 days below it. Six small squares per person showing which methods are done. Anything waiting only for a signature sorted oldest first.

That's the first screen in the walkthrough I posted this week. 3 minutes, demo data, no patient data.

Link in the first comment.

#LabManagement #ClinicalLaboratory #LabQuality
```

First comment:

```
The 3-minute walkthrough, plus a free 60-day pilot if you want to try it in your own lab: https://labreadypro.com/competency/?utm_source=linkedin&utm_medium=social&utm_campaign=competency-m1&utm_content=LI-03
```

### LI-04 · Tue 16 Dec · New hires

```
New hires are the competency records that slip most often.

They're generally assessed twice in their first year, then annually. That six-month check lands right when everyone has stopped thinking of them as "new."

Add travellers, cross-trained staff and a new test system, and the calendar gets messy fast.

What's worked for me:
→ Schedule the six-month and annual assessments the day the person starts
→ Schedule by person × test system, not one record at a time
→ Let a weekly email tell supervisors who's due in 30 days

Software or not, schedule it on day one.

How does your lab make sure the six-month check doesn't get missed?

#LabManagement #MedicalLaboratoryScience #ClinicalLaboratory
```

First comment:

```
Here's how bulk scheduling works in LabReady Pro (1:05 in the video): https://labreadypro.com/competency/?utm_source=linkedin&utm_medium=social&utm_campaign=competency-m1&utm_content=LI-04
```

### LI-05 · Wed 17 Dec · Founder story

```
I've spent nearly 40 years at the bench.

I've been the tech being assessed, the supervisor doing the assessing, and the person handing the binder to the inspector.

The work itself was never the problem. Labs are good at competency. The paperwork around it is the problem: chasing signatures, reconciling spreadsheets, rebuilding the same packet every year.

So this year I built the tool I always wanted. LabReady Pro schedules every assessment, keeps the evidence for all six methods in one place, locks signed records, sends the reminders, and prints the inspection packet.

It never stores patient data. It was built for the people who actually do this work.

I'm looking for a handful of chemistry departments to run it free for 60 days. If that's you, or someone you know, the link is in the comments.

#LabManagement #ClinicalChemistry #MedicalLaboratoryScience #LabQuality
```

First comment:

```
Free 60-day pilot, setup help included: https://labreadypro.com/competency/?utm_source=linkedin&utm_medium=social&utm_campaign=competency-m1&utm_content=LI-05
```

### LI-06 · Thu 18 Dec · Quiz links for problem solving

```
Method six, problem solving, is the one I see documented worst.

Usually it's a paper quiz that someone has to grade, file, and remember to attach to the right record.

What if the tech got a single-use link, took the quiz on their own phone between runs, and the score dropped straight into their competency record?

No grading. No filing. No missing quiz at inspection.

That's how it works in LabReady Pro. 25 seconds of the walkthrough shows it (1:28).

What does your lab use for problem-solving assessment: written quiz, case review, or something else?

#LabManagement #MedicalLaboratoryScience #ClinicalLaboratory
```

First comment:

```
Watch it here: https://labreadypro.com/competency/?utm_source=linkedin&utm_medium=social&utm_campaign=competency-m1&utm_content=LI-06
```

### LI-07 · Tue 23 Dec · Holiday staffing

```
Holiday weeks in the lab: short staffed, long shifts, and somebody covering a bench they haven't run in a while.

That's exactly when current competency matters most, and when nobody has time to check it.

A small thing worth doing before you leave for the holidays: look at who's covering which test systems over the next two weeks, and make sure their competency is current on each one.

If that takes more than a few minutes to answer, that's worth fixing in January.

To everyone working the bench this week: thank you.

#ClinicalLaboratory #MedicalLaboratoryScience
```

No first comment. This one is goodwill only.

### LI-08 · Tue 30 Dec · Year-end readiness check

```
Five questions to ask before the new year, if an inspection could land in 2027:

1. Can you list everyone who is overdue on competency right now?
2. Is every new hire's six-month assessment on the calendar?
3. Are all six methods documented for every person on every test system?
4. Is every record signed by the right people?
5. Could you hand an inspector the full packet today?

If any answer is "not quickly," that's your January project.

I built LabReady Pro so all five take minutes. Free 60-day pilot in the comments.

#LabManagement #LabQuality #ClinicalLaboratory #InspectionReadiness
```

First comment:

```
https://labreadypro.com/competency/?utm_source=linkedin&utm_medium=social&utm_campaign=competency-m1&utm_content=LI-08
```

### LI-09 · Tue 6 Jan · Plan this year in one afternoon

```
January is when supervisors look at the year's competencies and sigh.

Here's how it should go:

1. Pick the people
2. Pick the test systems
3. Choose annual, six-month, or initial training
4. Set the due dates
5. Click once

Every assessment for the year is created, with no duplicates of anything already open. Then a weekly email tells you who's coming due.

That's an afternoon, not a month.

If your 2027 plan still lives in a spreadsheet, the 60-day pilot is free and I'll load your staff and instruments for you.

#LabManagement #ClinicalLaboratory #MedicalLaboratoryScience
```

First comment:

```
https://labreadypro.com/competency/?utm_source=linkedin&utm_medium=social&utm_campaign=competency-m1&utm_content=LI-09
```

### LI-10 · Wed 7 Jan · Founding-lab offer

```
I'm opening founding-lab spots for LabReady Pro this month.

What you get:
→ 60 days free in your own lab
→ I load your staff and test systems for you
→ Launch pricing locked in for as long as you stay
→ No card, and no patient data, ever

What I ask:
→ A couple of short feedback calls
→ Honest answers about what's missing

Best fit: a chemistry department with 8 to 30 techs, running Roche or Abbott, with an inspection in the next 12 months.

If that's your lab, the link is in the first comment. If it's a colleague's, a tag would mean a lot.

#LabManagement #ClinicalChemistry #ClinicalLaboratory
```

First comment:

```
Request a founding-lab pilot: https://labreadypro.com/competency/?utm_source=linkedin&utm_medium=social&utm_campaign=competency-m1&utm_content=LI-10
```

### LI-11 · Thu 8 Jan · Ask the audience

```
Lab managers and supervisors: what should my next video cover?

A) Running a QC failure investigation step by step
B) Getting a traveller or new hire signed off fast
C) What inspectors look for in competency records
D) Something else (tell me)

Vote in the comments. I'll make the top answer next.

#LabManagement #MedicalLaboratoryScience #ClinicalLaboratory
```

No link. Use the answers to pick the next long-form video.

---

## Facebook Page

Post at around noon. Upload video natively where marked (Facebook ranks native video above links).

### FB-01 · Tue 9 Dec · Video launch

Use the Facebook post in `../youtube-competency-automation/social-posts.md`, uploading the video natively, with `utm_campaign=competency-m1&utm_content=FB-01` in the link.

### FB-02 · Fri 12 Dec · Free competency record

```
Free for any lab: a printable competency record covering all six assessment methods. 📋

Fill it in on screen or print it. No sign-up.

👉 https://labreadypro.com/labready/forms/competency-record.html

Always check it against your own accreditor's requirements.

#MedicalLaboratoryScience #LabManagement
```

Also share this one in MLS Facebook groups that allow free resources.

### FB-03 · Tue 16 Dec · Poll

```
Lab folks: which competency method is hardest to keep documented? 🧪

1️⃣ Direct observation
2️⃣ Result reporting
3️⃣ Record review
4️⃣ Maintenance and function checks
5️⃣ Blind or previously analysed samples
6️⃣ Problem solving

Drop a number in the comments 👇
```

### FB-04 · Fri 19 Dec · Clip: sign and lock (native video)

Upload YT-05's vertical clip.

```
Assessor signs. Supervisor signs. Director signs. 🔒

Each signature is stamped with name, role and time. Once the supervisor signs, the record locks, and every change is kept in a history nobody can rewrite.

Full 3-minute walkthrough and free 60-day pilot: https://labreadypro.com/competency/?utm_source=facebook&utm_medium=social&utm_campaign=competency-m1&utm_content=FB-04
```

### FB-05 · Tue 23 Dec · Thank you

```
To every tech, scientist and supervisor working the bench over the holidays: thank you. 🎄

Results don't stop for Christmas, and neither do you.
```

### FB-06 · Fri 2 Jan · New year, new cycle

```
New year, new competency cycle. 🗓️

If your plan for 2027 is "the same spreadsheet as last year," here's a 3-minute look at doing it differently: schedule the whole year in one click, then let the reminders run themselves.

▶ https://labreadypro.com/competency/?utm_source=facebook&utm_medium=social&utm_campaign=competency-m1&utm_content=FB-06
```

### FB-07 · Tue 6 Jan · QC failure checklist

```
QC failed. Now what? ⚠️

A free step-by-step checklist for investigating a QC failure, from first rerun to documenting the corrective action. Print it and keep it at the bench.

👉 https://labreadypro.com/labready/resources/qc-failure-checklist.html

#MedicalLaboratoryScience #QualityControl
```

### FB-08 · Thu 8 Jan · Pilot offer

```
Founding-lab spots are open for LabReady Pro. 🧪

✅ 60 days free in your own lab
✅ We load your staff and instruments for you
✅ Launch pricing locked in
✅ No card, no patient data

Built by a lab professional with nearly 40 years at the bench.

Request a pilot: https://labreadypro.com/competency/?utm_source=facebook&utm_medium=social&utm_campaign=competency-m1&utm_content=FB-08
```

---

## YouTube Shorts

Cut each Short from the 3:06 master (`labready-competency-tracking.mp4`) at the timestamps below, reframed to 9:16 with burned-in captions. Keep them under 40 seconds. Each one gets the same pinned comment and description pattern:

Description:

```
Full 3-minute walkthrough: https://www.youtube.com/watch?v=khGhfUJsmGI
Free 60-day pilot: https://labreadypro.com/competency/?utm_source=youtube&utm_medium=shorts&utm_campaign=competency-m1&utm_content=YT-0X
#Shorts #LabManagement #MedicalLaboratoryScience
```

Set **Related video** on each Short to the full walkthrough so viewers can tap through to it.

| ID | Date | Title | Clip | On-screen hook (first 2 seconds) |
|---|---|---|---|---|
| YT-01 | Mon 8 Dec | Still Tracking Lab Competency in a Spreadsheet? | 0:00–0:16 | "Inspection next week. Spreadsheet says…" |
| YT-02 | Thu 11 Dec | The 6 Lab Competency Methods in 30 Seconds | 0:16–0:48 | "6 things. Every tech. Every test system." |
| YT-03 | Mon 15 Dec | Schedule a Whole Year of Lab Competencies in One Click | 1:05–1:22 | "Stop creating competency records one at a time" |
| YT-04 | Thu 18 Dec | Problem-Solving Quiz That Grades Itself | 1:28–1:51 | "Method 6, without the paper quiz" |
| YT-05 | Mon 22 Dec | Competency Records Nobody Can Quietly Edit | 1:51–2:11 | "Signed. Stamped. Locked." |
| YT-06 | Mon 29 Dec | Stop Being Your Lab's Reminder System | 2:11–2:23 | "Who's overdue? Your inbox already knows." |
| YT-07 | Mon 5 Jan | Inspection Packet in One Click | 2:23–2:45 | "The inspector walks in. You click once." |
| YT-08 | Thu 8 Jan | Lab Competency That Runs Itself (Free 60-Day Pilot) | 2:44–3:06 | "Built by a lab tech with 40 years at the bench" |

Also, on the full video: reply to every comment within a day, and keep the pinned-comment question from `../youtube-competency-automation/youtube.md` ("What's the most painful part of competency in your lab?"). LI-11's poll and those replies pick the next long-form topic.
