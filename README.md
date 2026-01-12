# ON AG

### 📝 Project Metadata
- **Author:** Nizami Sevindi
- **Version:** 1.0.0
- **Date:** January 2026
- **Status:** Development
- **Tech Stack:** React, Vite, Context API, React Router, SCSS

# 👟 Shoe Finder App

## 📌 Overview

ON Shoe Finder App is a small interactive web application that helps users find the most suitable shoe model based on their preferences.

The user answers a short series of questions, and based on their selections, the application calculates scores for different shoe models and recommends:

- The **best matching** shoe
- Two **alternative matches**

The project is designed as a **lightweight MVP-style product recommender** with a strong focus on:

- Clean component architecture
- Predictable state flow
- Maintainable code structure
- Clear separation between UI, state, and data

---

## 🎯 Features

- Step-by-step quiz flow
- Dynamic question navigation
- Score-based recommendation engine
- Result page with:
  - Best match
  - Alternative matches
- Restart quiz 
- Safe guards against invalid states
- Loading / transition screen before showing results

---

## 🧱 Tech Stack

- **Framework:** React + TypeScript
- **Build Tool:** Vite
- **Routing:** react-router-dom
- **State Management:** React Context API
- **Styling:** SCSS
- **Data Source:** Local JSON file

---

## 🚀 How to Run

```bash
npm install
npm run dev
```

---

## 🚀 Project Structure

public/
 │   └── assets/
src/
 ├── components/
 │   ├── Layout/
 │   │    ├── Header/
 │   │    ├── Loading/
 │   │    └── NotFound/
 │   ├── QuizPage/
 │   ├── ResultPage/
 │   └── StartPage/
 ├── context/
 ├── data/
 │   └── data.json
 ├── styles/
 ├── types/
 ├── App.tsx
 └── main.tsx


## How it works

This application is built around a **data-driven quiz engine** and a **score-based recommendation system**. Below is the architectural overview of how the system operates.

---

### 1. Data-Driven Quiz Definition
All questions, answers, and scoring rules are defined in a single source of truth: `src/data/data.json`.

**Each question contains:**
* `id`: Unique identifier for the question.
* `copy`: The question text displayed to the user.
* `answers`: A list of potential options.

**Each answer defines:**
* `copy`: The answer text.
* `nextQuestion`: The ID of the next question to navigate to.
* `ratingIncrease`: A map that defines how much score should be added to specific shoe models.

---

### 2. Dynamic Navigation Logic
The quiz does not follow a fixed linear path. Instead, it uses **branching logic**:
* The app reads the `nextQuestion` field from the selected answer.
* The state updates to the new question ID instantly.
* If `nextQuestion` is `null` or empty, the engine triggers the "finished" state.

---

### 3. Scoring & Recommendation Algorithm
The recommendation engine works on a cumulative point system:
1. **Initial State:** Every shoe model starts with a score of $0$.
2. **Calculation:** When an answer is selected, the application iterates through the `ratingIncrease` object and adds the specified values to the global shoe state.
3. **Sorting:** Upon completion, the shoes are sorted using a descending sort algorithm:
   $$Score_{final} = \sum Score_{increments}$$
4. **Output:** The top 3 highest-rated shoes are sliced and displayed as the primary match and similar alternatives.

---

### 4. Global State Management (React Context API)
The application utilizes the **Context API** to maintain a single source of truth for:
* **Current Question Id:** Tracks user progress.
* **Shoe Scores:** Stores the real-time calculated ratings.
* **UI States:** Manages `isLoading` and `isFinished` flags.

---

### 5. Safety & Defensive UI Logic
To ensure a robust user experience, the app implements several safety guards:
* **Direct Access Protection:** If a user tries to access `/result` without completing the quiz, they are automatically redirected to the home page.
* **Refresh Handling:** Since the state is not persisted in LocalStorage (by design), any page refresh resets the application state. In such cases:
    * If the refresh occurs on the **Result Page**, the user is redirected to the **Start Page**.
    * If the refresh occurs **while the Quiz is in progress**, the user is redirected back to the **beginning of the Quiz**.
* **Session Persistence (Internal Navigation):** If a user leaves the quiz or result page using internal links (e.g., clicking the **ON Logo** in the header to go to the Start Page), the state is preserved. If they return, they can continue the quiz from where they left off or view their existing results.
* **Loading Simulation:** A brief loading state is used to provide visual feedback while the final ranking is processed.
* **Interactive Transition Experience:** As questions are answered, the next question is animated to move forward, aligning with the ON brand's spirit.
---

### 6. Reset & Restart Flow
The quiz can be reset at any time from the Result page. The reset logic:
* Clears all accumulated scores.
* Sets the question index back to $0$.
* Resets all boolean flags (`isFinished`, `isLoading`).
* Redirects the user to the landing page.

---

## 🚀 Conclusion & Business Impact

This application serves as a highly effective tool for guiding users through a diverse product range. By translating user preferences into data-driven recommendations, it significantly simplifies the decision-making process.

**Key Benefits:**
* **Enhanced Discovery:** Users gain immediate insight into which shoe categories (e.g., Performance, Lifestyle, Trail) align with their specific needs.
* **Reduced Choice Overload:** By filtering a complex product catalog down to the top 3 matches, the application prevents "Analysis Paralysis."
* **Decision Acceleration:** Based on industry benchmarks for guided selling tools, this interactive approach is estimated to **increase decision-making speed by up to 70%** compared to traditional manual filtering and browsing. (Hick's Law and Guided Selling Datas)

This MVP demonstrates how a seamless, data-driven UX can transform the shopping experience from a search task into a personalized journey.
