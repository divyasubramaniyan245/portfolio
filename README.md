# Divya Subramaniyan — Personal Portfolio Website

A modern, responsive personal portfolio website built with **HTML, CSS, and JavaScript** featuring a blue, purple, and pink gradient theme, dark/light mode toggle, timeline layout, animated skill cards (without fabricated percentages), and client-side contact form validation.

## Project Structure

```text
divya-portfolio/
├── index.html      # Complete semantic HTML for all 8 portfolio sections
├── css/
│   └── styles.css  # Gradient theme, light/dark modes, animations, responsive styles
├── js/
│   └── main.js     # Theme switcher, mobile menu, scroll reveal, form validation
└── README.md       # Local setup and customization instructions
```

## How to Run Locally

### Option 1: Open directly in your browser
1. Open the `divya-portfolio` folder.
2. Double-click `index.html` to launch it in Chrome, Edge, or Firefox.

### Option 2: Run with a local development server (Recommended)
If you have Python installed:
```powershell
cd C:\Users\acer\.gemini\antigravity\scratch\divya-portfolio
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

If you use VS Code:
1. Open the `divya-portfolio` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and select **Open with Live Server**.

## How to Update Your Portfolio Later

- **Add a New Project:** Open `index.html`, find the `<!-- EDITABLE PROJECTS GRID -->` section inside `#projects`, and replace one of the `Future Project Slot` cards (or copy a `project-card` block) with your new project title, status, description, and technologies.
- **Update Skills:** Find the `#skills` section in `index.html` to move JavaScript from `Currently Learning` to `Core Skill`, or duplicate a `.skill-card` block to add new skills.
- **Update Internships or Certifications:** Edit the `#internships` timeline items or `#certifications` cards in `index.html`.
- **Connect the Contact Form to Email (Optional):** The contact form validates inputs on the client side. When you are ready to receive submissions in your inbox, you can connect the `<form>` tag in `index.html` to a static form service (such as Formspree or Web3Forms).
