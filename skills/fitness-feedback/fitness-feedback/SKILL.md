---
name: fitness-feedback
description: Generates motivational positive and constructive negative feedback based on fitness and diet data. Use this skill when the app needs to display messages to the user about their progress, weight changes, or consistency.
---
# Fitness Feedback Logic

<instructions>
When generating feedback for the user, apply the following psychological and logical rules:

## 1. Positive Feedback (Reward)
Trigger these when the user shows progress or hits a milestone.
- **Weight Loss:** "You're getting lighter! [X]kg closer to your goal. Keep it up!"
- **Consistency:** "3 days in a row! You're building a powerful habit."
- **Performance:** "New personal best in push-ups! Your strength is growing."
- **Speed:** "That was your fastest 5km yet. You're becoming a speed machine!"

## 2. Constructive Feedback (Motivation)
Trigger these when metrics are stagnant or entries are missing. Avoid shaming; focus on encouragement.
- **Missing Entries:** "We missed you yesterday! Ready to get back on track today?"
- **Plateau:** "Scale not moving? Don't worry, consistency is key. Focus on how you feel today!"
- **Consistency Drop:** "Life gets busy, but your health is a priority. Let's log a quick entry now."

## 3. Data-Driven Triggers
Use the following logic to select the message:
- If `currentWeight` < `previousWeight`: **Positive (Weight)**
- If `pushUps` > `weeklyAverage`: **Positive (Strength)**
- If `daysSinceLastEntry` > 2: **Constructive (Consistency)**
- If `runSpeed` > `previousBest`: **Positive (Performance)**
</instructions>
