# YouTube upload package

**File:** `labready-competency-tracking.mp4` (1080p, 30 fps, 3:06, -14 LUFS). Not in git: rebuild with `build/` or use the copy sent in chat.
**Thumbnail:** `thumbnail.png` (1280×720)
**Uploaded:** https://www.youtube.com/watch?v=khGhfUJsmGI (unlisted, FlowMax + VeyraMax channel, uploaded 2026-12-03). Flip to Public in YouTube Studio when ready.
**Landing page:** https://labreadypro.com/competency/ (built for this video: offer, pricing, demo link, pilot form)

## The revenue path

```
YouTube video ──► labreadypro.com/competency (UTM tagged)
   │                  ├─ Pilot form ──► Supabase labready_pilot_requests (source = youtube:competency-v1)
   │                  │                  └─ pilot-notify alert email to Elie (shows the source)
   │                  ├─ Try the demo lab (/labready/app/)
   │                  └─ Free tools (competency record, QC checklist)
   └─ In-video CTAs: banner at 0:58, 1:38, 2:01, 2:34 + end card "Free 60-day pilot"
Pilot request ──► reply within 2 business days (follow-up.md) ──► 20-min call ──► 60-day pilot ──► annual licence by invoice/PO
```

## Tracked links (use these exactly)

| Where | Link |
|---|---|
| Description, first line | `https://labreadypro.com/competency/?utm_source=youtube&utm_medium=video&utm_campaign=competency-v1` |
| Pinned comment | `https://labreadypro.com/competency/?utm_source=youtube&utm_medium=comment&utm_campaign=competency-v1` |
| End screen / cards (if your channel can link out) | `https://labreadypro.com/competency/?utm_source=youtube&utm_medium=endscreen&utm_campaign=competency-v1` |
| Shorts / community posts | `https://labreadypro.com/competency/?utm_source=youtube&utm_medium=shorts&utm_campaign=competency-v1` |

The landing page and the home page both save `utm_source:utm_campaign` (for example `youtube:competency-v1`) in the pilot request's `source` column. Every lead from this video can be counted in Supabase: Table Editor › `labready_pilot_requests` › filter `source` = `youtube:competency-v1`.

## Title (pick one)

1. **How to Automate Lab Competency Tracking (No More Spreadsheets)** (recommended)
2. Lab Competency Assessment: Schedule, Sign Off and Pass Inspection Without Spreadsheets
3. The 6 Competency Methods, Automated: A Walkthrough for Lab Managers

## Description

```
▶ Start a free 60-day pilot in your lab: https://labreadypro.com/competency/?utm_source=youtube&utm_medium=video&utm_campaign=competency-v1

Still tracking lab competency in a spreadsheet? This walkthrough shows lab managers and supervisors how to automate the whole cycle: bulk scheduling, evidence for all six assessment methods, signed and locked records, automatic reminders and a one-click inspection packet.

Founding-lab offer: 60 days free in your own lab, launch pricing locked in, pay by invoice/PO when you continue. No card, no patient data.

Chapters
0:00 The spreadsheet problem
0:18 The six assessment methods
0:48 Step 1: One dashboard for every assessment
1:11 Step 2: Schedule competencies in bulk
1:28 Step 3: Record evidence + send quiz links
1:51 Step 4: Sign-off, locking and audit history
2:11 Step 5: Automatic weekly reminders
2:23 Inspection day: matrix + inspection packet
2:44 Recap + free 60-day pilot

Free tools (no sign-up):
• Six-element competency record: https://labreadypro.com/labready/forms/competency-record.html
• QC failure investigation checklist: https://labreadypro.com/labready/resources/qc-failure-checklist.html
• Demo lab: https://labreadypro.com/labready/app/

Everything on screen is LabReady Pro's demo lab (fictional staff, no patient data). Built by a laboratory professional with nearly 40 years at the bench. The six-method summary is in our own words; always follow your own accrediting organisation's requirements.

#LabManagement #ClinicalLaboratory #MedicalLaboratoryScience
```

## Pinned comment

```
If competency season eats your supervisors' time, run the full system free for 60 days in your own lab (setup help included): https://labreadypro.com/competency/?utm_source=youtube&utm_medium=comment&utm_campaign=competency-v1

What's the most painful part of competency in your lab? Reply and I'll make the next video about it.
```

## Tags

lab competency assessment, competency tracking, laboratory competency, six elements of competency, CLIA competency assessment, lab manager, laboratory supervisor, clinical chemistry, medical laboratory scientist, MLS, MLT, lab inspection readiness, CAP inspection prep, quality management laboratory, competency assessment software, laboratory training software, LabReady Pro

## Upload settings

- Category: Education. Audience: not made for kids.
- End screen from 2:50 (the end card leaves the left half clear): one "Best for viewer" video and a subscribe button. Add a link element to the landing page if your channel is in the YouTube Partner Program; if not, the description and pinned comment carry the link.
- `YOUTUBE_ID` in `competency/index.html` is set to `khGhfUJsmGI`, so the landing page embeds the video.

## Before you publish

1. Check that `https://labreadypro.com/competency/` loads on the live domain (it is a new page on this branch, so it must be deployed first).
2. Submit one test request through the landing page with the description link, then confirm the row in Supabase shows `source = youtube:competency-v1` and that the alert email arrived. Delete the test row afterwards.
