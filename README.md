# Typing-increaser
📌 Typing Speed Test Web App

A simple and interactive Typing Speed Test web application built using HTML, CSS, and JavaScript. This app helps users improve their typing speed and accuracy with real-time feedback.

🚀 Features
⏱️ Time-based typing test (30s / 60s)
🎯 Difficulty levels (Beginner / Pro)
📊 Real-time typing stats:
WPM (Words Per Minute)
Accuracy (%)
🎨 Live word highlighting:
✅ Correct (Green)
❌ Wrong (Red)
🟡 Current word (Yellow)
🔁 Restart option
📱 Responsive UI design
🛠️ Technologies Used
HTML5
CSS3
JavaScript (Vanilla JS)
Google Fonts (Poppins)
Font Awesome Icons
📂 Project Structure
Typing-Speed-Test/
│── index.html     # Main UI structure
│── script.js      # Logic & functionality
⚙️ How It Works
Random words are generated and displayed on screen.
User starts typing in the input box.
Timer starts automatically on first input.
Each word is checked:
Correct → Green
Incorrect → Red
At the end:
Accuracy (%) is calculated
WPM is displayed
🧠 Logic Overview
Words are dynamically generated using JavaScript.
Each word is wrapped inside a <span> for styling.
Input is tracked in real-time.
Timer is controlled using setInterval().

WPM Calculation:

WPM = correct words × factor

Accuracy Calculation:

Accuracy = (correct / total typed) × 100
▶️ How to Run

Download or clone the repository:

git clone https://github.com/mjpk123/typing-speed-test.git
Open index.html in your browser
📸 Preview

<img width="1701" height="827" alt="Screenshot (195)" src="https://github.com/user-attachments/assets/61d9f349-93df-4e05-9ffa-728c6d959a40" />


🔮 Future Improvements
Add leaderboard
Add user login system
Store scores in database
Add more difficulty levels
Add sound effects
🤝 Contributing

Feel free to fork this repo and improve it 🚀

📄 License

This project is open-source and free to use.
