# 🚀 CodeForge — Student Tech Club & Workshop Portal

**CodeForge** is a clean, responsive, single-page front-end web application built for a college developer community. It allows students to explore upcoming technical workshops, filter sessions by domain, claim event seats with duplicate-booking protection, and switch between Light and Dark themes—built entirely with pure **HTML5, CSS3, and Vanilla JavaScript**.

---

## ✨ Key Features

* **Smooth Single-Page Navigation:** Sticky top navigation bar (`Home`, `Workshops`, `My Passes`, `Connect`) with smooth scrolling across sections.
* **Interactive Track Filtering:** Dynamically filter workshops by category (**All Tracks**, **Web Dev**, **AI & Data**) without page reloads.
* **Live Seat Claiming & Pass Tracker:** Click `+ Claim Seat` to register for a workshop, automatically adding it to the **My Passes** section and updating the total seat counter in real time.
* **Duplicate-Booking Protection:** Prevents registering for the same session twice and provides instant visual feedback (`✓ Seat Claimed`).
* **Light / Dark Theme Toggle:** Switch seamlessly between Light Mode and Dark Mode using CSS custom properties (`:root` variables) and JavaScript class toggling.
* **Responsive Card Layout:** Built with **CSS Grid** and **Flexbox** to adapt smoothly across desktop, tablet, and mobile screens.

---

## 🛠️ Tech Stack

* **HTML5** — Semantic page structure and section anchoring
* **CSS3** — Flexbox, CSS Grid, CSS Variables (`:root`), and responsive styling[cite: 2]
* **Vanilla JavaScript (ES6)** — DOM manipulation, event handling, dynamic element creation, and UI state management

---

## 📂 Project Structure

```text
codeforge/
├── index.html      # Main HTML structure (Navbar, Hero, Workshops, Passes, Footer)
├── style.css       # Styling, responsive Grid/Flexbox layouts, and Dark/Light theme variables
├── script.js       # Interactive filtering, seat claiming, reset logic, and theme toggle
└── README.md       # Project documentation
