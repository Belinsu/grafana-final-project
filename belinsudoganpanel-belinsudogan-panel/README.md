# Custom Panel Plugin for Grafana
**Student:** Belinsu Doğan
**Course:** Final Project - Fall 2025

## Project Overview

This project is a highly customizable, interactive, and data-driven visualization panel developed for Grafana using React and TypeScript. While it started from the basic template, I have significantly expanded it to include **over 25 bonus features**, focusing on real-time data processing, advanced UI customization, and interactivity.

It meets all mandatory requirements (builds successfully, loads in Grafana, displays student name) and includes extensive additional capabilities.

---

## Features & Bonus Implementation

Here is the detailed list of features I implemented for the bonus points:

### 1. Advanced Data Logic & Monitoring (Real-Time)
* **Real-Time Data Parsing:** The panel does not use mock data. It iterates through `data.series` from Grafana and counts total data points dynamically.
* **Automatic Statistics:** The panel automatically calculates and displays **Max**, **Min**, and **Average** values based on the incoming dataset.
* **Threshold Logic (Traffic Light System):** I implemented a monitoring logic. If the total data count falls below a user-defined limit, the panel turns **RED** and displays a "⚠️ CRITICAL" warning.
* **Smart Alarm System:** The status badge starts **blinking** (animation) automatically when the panel enters the critical state.
* **Live Digital Clock:** Integrated a real-time digital clock using React Hooks (`useEffect`), with a toggle to switch between **12h (AM/PM)** and **24h** formats.

### 2. UI/UX & High-Level Customization
* **Gradient Background Mode:** Users can switch from a solid color to a dual-color **Gradient** background for a modern look.
* **Rotation (Tilt) Effect:** The panel can be rotated (tilted) left or right via a slider setting for dynamic dashboard designs.
* **Font Selection:** I added a font picker that allows switching between **Modern (Inter)**, **Retro (Courier New)**, **Classic (Times)**, and **Fun (Comic Sans)** styles.
* **Glassmorphism & Shadows:** The UI uses modern CSS transparency and blur effects. Shadow depth can be toggled on/off.
* **Full Style Control:** Users have full control over:
    * **Border Radius:** Change panel shape from square to round.
    * **Border Width & Color:** Add custom borders.
    * **Opacity:** Adjust the transparency of the panel.
* **Text Alignment:** Content can be aligned to the Left, Center, or Right.

### 3. Interactivity
* **Click-Through URL:** The panel functions as a clickable link. Users can define a destination URL (e.g., Google or School Website) in the settings.
* **Hover Animations:** Implemented a smooth "scale-up" animation when hovering over the panel.
* **Responsive Design:** The text and layout automatically adapt to the panel size when resized on the dashboard.

---

## 🛠️ Installation & Run Instructions

To run this project, you need Node.js and Docker installed.

### 1. Install Dependencies
Navigate to the project directory and install the required packages:

```bash
npm install