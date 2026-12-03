# Turning video leads into paid licences

Each pilot request arrives in `labready_pilot_requests`, and the pilot-notify email reaches Elie within minutes. Replying to that email goes straight to the requester. Track each lead through `status`: `new → contacted → demo → pilot → paid / lost`.

## 1. Reply within one business day (the page promises two)

**Subject:** Your LabReady Pro pilot: 20 minutes this week?

> Hi {first name},
>
> Thanks for asking about a pilot for {lab}. You mentioned {their "hardest part" answer, or: competency tracking}, and that's exactly what the first release is built for.
>
> Next step is a 20-minute call. I'll show the system with your own test systems on screen and agree what the 60 days should prove. Does {day} at {time} or {day} at {time} work? (Or pick a time here: {booking link}.)
>
> Before the call, it helps to have a spreadsheet of your testing staff (name, position, hire date) and your chemistry test systems/instruments. I'll load them for you.
>
> Elie
> LabReady Pro · labreadypro.com

No reply after 3 business days: send one short nudge ("Still worth a look before competency season?"). Still nothing after 7 more days: mark the lead `lost`, with a note.

## 2. The 20-minute call

| Minutes | What |
|---|---|
| 0–5 | Their current process: how many staff and test systems, where records live today, the next inspection date |
| 5–13 | Demo using *their* staff and test systems (import their spreadsheet live, or beforehand): dashboard, bulk schedule, one record, sign-off, inspection packet |
| 13–17 | Agree pilot success criteria: e.g. "all annual competencies for chemistry scheduled and at least 5 records signed off in 60 days" |
| 17–20 | Pick the licence tier now (pilot is free; tier decides the price they lock in). Ask: who signs the PO, and what's the purchasing process? |

## 3. During the 60 days

- **Day 1:** account created, staff and test systems imported, assessments scheduled in bulk, the supervisor added to the weekly reminders.
- **Day 14:** check-in email: records started, any friction?
- **Day 30:** 15-minute check-in against the success criteria.
- **Day 45:** send the quote (below) and ask who it should go to.
- **Day 60:** licence starts on PO receipt. If the PO is slow, offer a 30-day extension once, in writing.

## 4. Quote / renewal email (day 45)

**Subject:** LabReady Pro: founding-lab pricing for {lab}

> Hi {first name},
>
> Here's where the pilot stands: {N} competencies scheduled, {N} signed off, inspection packet ready for {section}.
>
> To keep going after day 60, the {tier} licence ({users}) is **{price}/year** at founding-lab pricing, locked for as long as you stay subscribed. We invoice annually; a PO is fine. I can send a formal quote and W-9 to your purchasing contact. Who should I send them to?
>
> Elie

Tiers (match the website): Small Lab $1,500/yr (up to 10 users) · Lab Department $3,000/yr (up to 25, one instrument pack) · Large Laboratory $5,000/yr (up to 50, two packs) · Hospital/Network from $10,000/yr.
Add-ons: instrument pack $1,500–$5,000 · custom competency implementation $2,500–$7,500.

## 5. Weekly numbers to watch (Supabase)

```sql
-- Leads from this video, by status
select status, count(*) from labready_pilot_requests
where source like 'youtube:%' group by status order by 2 desc;
```

Watch the conversion steps: views → landing visits (UTM) → requests → calls → pilots → paid. If requests are low but calls convert, push more traffic (Shorts, LinkedIn). If calls are low, the reply is too slow or too long.
