# Password Generator (Study Project)

Generate two random passwords with a clean UI and a couple of simple options.

This is a **learning project** I built to practice what I’ve studied so far—mainly **DOM manipulation**, **events**, working with **form inputs**, and basic UI styling using **vanilla HTML/CSS/JS**.

## What You Can Do

- Generate **two passwords** at once
- Choose whether to include:
  - **Numbers**
  - **Symbols**
- Set the password length (**6 to 32 characters**)
- Copy either password with a **Copy** button

## How To Run Locally

No installation needed.

1. Download or clone the repository
2. Open `index.html` in your browser

Tip (optional): if you use VS Code, the **Live Server** extension makes it easier to run and auto-reload.

## Project Structure

```text
.
├─ index.html
└─ src/
   ├─ css/
   │  └─ style.css
   └─ js/
      └─ main.js
```

## Learning Notes

This project intentionally stays small and readable. The goal is to reinforce fundamentals rather than build a production-ready password manager.

## Important (Security Note)

This project uses `crypto.getRandomValues()` when available (with a fallback to `Math.random()` for older environments).

- `Math.random()` is **not cryptographically secure**.
- If you need security-grade passwords, rely on `crypto.getRandomValues()` only.

## Ideas To Improve Next

- Add rules such as “at least one number/symbol”
- Option to exclude ambiguous characters (e.g., `O/0`, `l/1`)
- Add small UX touches (toast notifications, disable copy when empty, etc.)

## License

Free to use for learning and personal projects.

