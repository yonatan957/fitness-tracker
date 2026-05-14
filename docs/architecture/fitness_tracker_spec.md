# Technical Specification: Fitness & Diet Tracker

## 1. Overview
A clean, motivational personal fitness tracker focused on daily metrics (weight, running, strength) with progress visualization and user profiling.

## 2. Page Structure & Components
### Pages
- **Dashboard (Home):**
  - Summary stats (Today's weight, Last run, Weekly push-ups).
  - "Quick Add" floating button.
  - Motivational quote/feedback banner.
- **Progress (Graphs):**
  - Interactive charts for Weight over time.
  - Running performance (Speed vs. Distance).
  - Strength progress (Push-ups).
- **Log (History):**
  - Chronological list of all entries.
  - Edit/Delete functionality.
- **Profile:**
  - Profile picture.
  - Body type selection (e.g., Ectomorph, Mesomorph, Endomorph).
  - General settings.

### Components
- `MetricCard`: Displays a single number with an icon.
- `ChartContainer`: Wrapper for visualization.
- `EntryForm`: Reusable modal for logging data.
- `FeedbackToast`: Displays motivational messages.

## 3. Data Schema (JSON)
The data will be stored in a flexible format to allow for future migrations.

```json
{
  "user": {
    "name": "User Name",
    "profilePicture": "base64_or_path",
    "bodyType": "Mesomorph",
    "settings": { "theme": "light" }
  },
  "logs": [
    {
      "date": "2026-05-14",
      "weight": 80.5,
      "workout": {
        "run": {
          "distanceKm": 5.0,
          "speedFirst5km": 12.5
        },
        "pushUps": 50,
        "notes": "Feeling strong"
      },
      "feedback": {
        "type": "positive",
        "message": "Great job on the 5km run!"
      }
    }
  ]
}
```

## 4. Technical Strategy
- **Framework:** Vanilla HTML/JS with Tailwind CSS (as per `tailwind-styling` skill).
- **Visualization:** [Chart.js](https://www.chartjs.org/) for interactive graphs.
- **Storage:** LocalStorage for the prototype, structured to be easily moved to a backend.
- **Typography:** Inter or System UI (Sans-serif) with large, bold headings for a clean look.

## 5. Feedback Logic
- **Positive:** Triggered when weight decreases (if goal is loss), run speed increases, or push-up count exceeds weekly average.
- **Negative (Constructive):** Triggered when consistency drops (e.g., no logs for 3 days). Focus on encouragement: "Ready to get back on track?"
