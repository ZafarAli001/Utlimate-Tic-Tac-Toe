# ⚡ Ultimate Tic Tac Toe Game

A modern, interactive Tic Tac Toe game built with **HTML5, CSS3, and Vanilla JavaScript**. Features beautiful animations, smooth gameplay, and a professional user interface.

## 🎮 Features

- **Two-Player Mode**: Play against a friend on the same device
- **Beautiful UI**: Modern glassmorphism design with gradient animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Score Tracking**: Keep track of wins and draws across multiple games
- **Custom Player Names**: Set custom names for both players
- **Auto-Play Option**: Automatically start new games after a draw
- **Smooth Animations**: Interactive animations and transitions throughout
- **Professional Modal Dialogs**: Game results displayed in elegant modals instead of alerts

## 🎨 Design Highlights

- **Animated Gradient Background**: Dynamic color-shifting background
- **Glassmorphism Effects**: Modern frosted glass aesthetic
- **Responsive Grid Layout**: 3-column layout (Scores | Game | Tips)
- **Interactive Elements**: Hover effects and smooth transitions
- **Mobile Optimized**: Adapts beautifully to all screen sizes

## 🚀 Getting Started

### Quick Start

1. Clone the repository:
```bash
git clone https://github.com/ZafarAli001/ultimate-tic-tac-toe.git
cd ultimate-tic-tac-toe
```

2. Open in your browser:
```bash
# Simply open index.html in your preferred web browser
start index.html
```

Or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if installed)
npx http-server
```

Then navigate to `http://localhost:8000`

## 📁 Project Structure

```
ultimate-tic-tac-toe/
├── index.html          # Main HTML file
├── style.css          # Complete styling with animations
├── script.js          # Game logic and interactions
├── README.md          # Project documentation
└── .gitignore         # Git ignore file
```

## 🎯 How to Play

1. **Set Player Names** (Optional):
   - Enter custom names in the input fields
   - Click "APPLY NAMES" button

2. **Make Your Move**:
   - Click on any empty cell to place your mark
   - X goes first, then O alternates

3. **Win or Draw**:
   - Get 3 marks in a row (horizontal, vertical, or diagonal) to win
   - Fill all 9 cells without getting 3 in a row = Draw

4. **Start New Game**:
   - Click "NEW GAME" button to reset the board
   - Enable "Auto Play" to automatically start the next game after a draw

## ⚙️ Technologies Used

- **HTML5**: Semantic markup and structured layout
- **CSS3**: 
  - Grid layouts
  - Flexbox
  - Gradients and animations
  - Glassmorphism effects
  - Media queries for responsiveness
- **Vanilla JavaScript**:
  - DOM manipulation
  - Event handling
  - Game logic and state management
  - Dynamic score updates

## 📊 Winning Combinations

The game checks for wins in all 8 possible directions:
- 3 Horizontal: Top row, middle row, bottom row
- 3 Vertical: Left column, middle column, right column
- 2 Diagonal: Top-left to bottom-right, top-right to bottom-left

## 🎨 Customization

### Change Colors:
Edit the CSS variables in `style.css`:
```css
/* Primary colors */
#667eea  /* Blue */
#764ba2  /* Purple */
#f093fb  /* Pink */
#4facfe  /* Cyan */
```

### Modify Game Board Size:
In `style.css`, adjust `.board-cell` dimensions:
```css
.board-cell {
    width: 120px;  /* Change this */
    height: 120px; /* And this */
}
```

## 📱 Browser Compatibility

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile Browsers

## 🔧 Performance Optimizations

- **Minified CSS** - Ready for production deployment
- **Vanilla JavaScript** - No framework overhead
- **Efficient DOM queries** - Minimized DOM manipulation
- **Smooth animations** - GPU-accelerated transforms
- **Responsive images** - Scalable icons and emojis

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Created By

**Zafar Ali**
- 🔗 [GitHub](https://github.com/ZafarAli001)
- 💼 [LinkedIn](https://www.linkedin.com/in/zafar-ali-20770b316/)
- 📧 [Email](mailto:alizafar6232@gmail.com)

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🐛 Bug Reports

Found a bug? Please create an issue with:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser and OS information

## 🎓 Learning Resources

This project demonstrates:
- Semantic HTML5 structure
- Modern CSS3 techniques (Grid, Flexbox, Animations)
- Vanilla JavaScript best practices
- Game logic and state management
- Responsive web design
- DOM manipulation and events

Perfect for learning frontend development concepts!

## 🚀 Future Enhancements

Planned features:
- [ ] AI opponent (Easy, Medium, Hard difficulty)
- [ ] Game history and statistics
- [ ] Dark/Light theme toggle
- [ ] Sound effects and background music
- [ ] Leaderboard functionality
- [ ] Local storage for persistent scores

## 📞 Support

For support, open an issue or contact at alizafar6232@gmail.com

---

**Made with ❤️ by Zafar Ali**

Last Updated: March 1, 2026
