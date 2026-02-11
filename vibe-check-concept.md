# Vibe Check – Concept Notepad

## Core idea

- **Input:** People submit "how I feel today" (mood) for a given day.
- **Output:** An aggregated "vibe" for that day (and optionally over time).
- **Scope:** Vibe is **per group of friends**, not global. Each friend group has its own daily vibe.

---

## Data model (conceptual)

### Group

- Id, name, optional slug or invite code.
- Created by one person; others join via link/code or invite.

### Member / User

- Some notion of "person" so the same human can be in multiple groups and submit one mood per day.
- Options: anonymous member (nickname + secret link per group) or account (email/login). For "friends," accounts or stable identity per group are usually better.

### GroupMember

- Links a person to a group (userId ↔ groupId, or anonymous memberId ↔ groupId).
- Optional: role (e.g. creator vs member).

### Mood

- One row per (person, date).
- **Choice:** One mood per person per day (global) vs one per (person, group, date).
- **Recommendation:** One mood per person per day. Same mood is used for every group they're in. Group vibe = aggregate of its members' moods that day.

### Vibe (aggregate)

- **Computed:** For (groupId, date), take all GroupMembers, get their Mood rows for that date, then average (or distribution).
- Optionally **stored** in a `DailyVibe` table (groupId, date, averageScore, count) for fast display and history.

---

## Mood input options

- **Fixed set:** 3–5 emoji or labels (e.g. 😢 / 😐 / 🙂 / 😄). Easiest to aggregate.
- **Scale:** 1–5 or 1–10. Gives numeric average.
- **Hybrid:** Pick emoji + optional short note. Aggregate on the emoji.

---

## How "vibe" is defined

- **If numeric:** Average = "today's vibe score"; count = how many checked in.
- **If categories:** Distribution (% per bucket); or map to numbers and average.
- **Over time:** Vibe per day (chart); optional "this week's average," trend.

**Per group:** Vibe for a group on a date = aggregate (e.g. average + count) of the moods submitted that day by everyone who is a member of that group.

---

## Flows

**Creating a group**

- User creates a group (name, optional invite code).
- Gets a shareable link/code to invite friends.

**Joining a group**

- Friend opens link or enters code → joins as member.
- With accounts: sign up / "Join with Google" then you're in. Anonymous: nickname + magic link.

**Submitting mood**

- Each day, user submits **one** mood (global for that day).
- Stored as (userId, date, value). No group chosen at submit time.

**Viewing vibe**

- User picks a **group** (or lands on a group page).
- Sees **that group's vibe** for today (and optionally past days): average, count, distribution.
- Only moods from **that group's members** are included.

**Privacy**

- Vibe is per group: only members of that group see that group's aggregate.

---

## Fit with current stack

- **Backend:** New models (Group, User/Member, GroupMember, Mood; optional DailyVibe). Routes: create/join group, submit mood, get vibe for group+date, vibe history.
- **Frontend:** Group create/join, mood submit, vibe view (today + optional history). Tasks can stay or be removed.

---

## Decisions to make

1. **Mood type:** Fixed options (emoji/labels), numeric scale, or hybrid?
2. **Identity:** Anonymous (cookie/session) vs one submission per day per IP vs accounts?
3. **One submission per day per person?** (Recommended: yes.)
4. **Vibe:** Only "today" at first, or "vibe history" (past days)?
5. **Tasks:** Keep as separate feature or remove and go vibe-only?
