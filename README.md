# Urban Hotels 

The **current repository** is a dashboard prototype for my design [use case](https://dandediu.com/work/urban-hotels).

## 🚀 Scope of the Project
The goal of this project is to provide reception and administrative staff at Urban Hotels with an instant, data-driven operational snapshot. By replacing heavy enterprise layouts with a clean UI, the dashboard solves a critical workflow problem: enabling staff to see immediate property capacity trends without navigating complex sub-menus.

## Context
A lightweight, high-performance internal analytics dashboard designed for property management staff to monitor hourly guest traffic, room metrics, and operational performance in real-time. The project prioritizes interface clarity, extreme speed, and zero visual noise.

## 🛠️ Tech Stack & Libraries Used

To ensure the client bundle remains incredibly tiny and lightning-fast, this project intentionally avoids heavy frameworks (like React or Vue) or heavy visualization engines. Instead, it utilizes a modern, hyper-focused reactive stack:

* **[Alpine.js](https://alpinejs.dev/)** **(v3.x via CDN):** Handles all client-side reactivity, interactive component states (like the profile popover toggle), and dynamic sidebar navigation scoping with zero boilerplate.
* **[Frappe Charts](https://www.google.com/search?q=https://frappe.github.io/charts/)** **(via CDN):** A dependency-free, lightweight charting engine that renders clean, responsive SVGs. Used specifically to build the hourly guest analytics line chart with minimal memory footprint.
* **[Tailwind CSS](https://tailwindcss.com/):** Used for rapid utility-first styling. The dashboard relies heavily on the **Tailwind Slate color palette** (`slate-500`, `slate-200`) to maintain a quiet, accessible, and highly scannable visual hierarchy.

## 🌐 Deployment

This dashboard is automatically compiled and published using **GitHub Pages**. Any changes pushed to the `main` branch will automatically trigger an environment update.

Live URL: `https://dandediu.github.io/urban-hotels-dashboard/`

## 📄 License

This project is open-source and available under the [MIT License](https://www.google.com/search?q=LICENSE). Feel free to modify, distribute, or adapt the patterns for your own applications.
