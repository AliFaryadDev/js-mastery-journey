
# Tic-Tac-Toe Game | JavaScript | DOM

A simple and interactive Tic-Tac-Toe game built using HTML, CSS, and JavaScript.

This project helped me practise DOM manipulation, event handling, conditional statements, and working with arrays of DOM elements.

## 🎮 Game Preview

Players take turns placing X and O on a 3×3 game board. The first player to get three marks in a row, column, or diagonal wins the game.

If all nine boxes are filled without a winner, the game ends in a draw.

## 🚀 Features

- Two-player gameplay (X and O).
- Automatic turn switching between players.
- Winner detection across rows, columns, and diagonals.
- Draw detection when all boxes are filled.
- Disabled buttons after selecting a box to prevent multiple clicks.
- Winner message when a player wins.
- Draw message when the game ends in a tie.
- Reset button to restart the current game.
- New Game button to start a fresh game.
- Win sound effect when a player wins.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation

## 💡 JavaScript Concepts I Practised

### 1. querySelector() and querySelectorAll()

Used to select HTML elements from the DOM.

- `querySelector()` selects the first matching element.
- `querySelectorAll()` selects all matching elements.

### 2. addEventListener()

Used to handle user interactions such as clicking game boxes, resetting the game, and starting a new game.

### 3. Event Delegation

Instead of adding a separate click event listener to every game button, I added one event listener to the parent container.

This allows the parent element to handle clicks from its child buttons.

### 4. closest()

Used to find the nearest parent or matching button element from the clicked target.

```javascript
const box = event.target.closest("button");
if (!box) return;
```

### 5. forEach()

Used to loop through all nine game buttons when resetting the board.

```javascript
position.forEach((btn) => {
  btn.innerText = "";
  btn.disabled = false;
});
```

### 6. classList.add() and classList.remove()

Used to show and hide the game section, header, and message box.

### 7. Conditional Statements

Used to check whose turn it is, identify winning combinations, and detect a draw.

### 8. DOM Properties

Practised working with:

- `innerText`
- `disabled`
- `event.target`

### 9. JavaScript Audio()

Used the Audio object to play a sound when a player wins.

```javascript
const winSound = new Audio("win.mp3");
winSound.play();
```

## 🧠 Game Logic

The game uses a variable named `x` to track whose turn it is.

- If `x` is true, the current player places X.
- Otherwise, the current player places O.
- After each move, the turn switches.

A `count` variable keeps track of the total moves.

The `showWin()` function checks all eight possible winning combinations:

- 3 Rows
- 3 Columns
- 2 Diagonals

If a winning combination is found, the winner's mark is stored and the game ends.

If all nine boxes are filled without a winner, the game displays a draw message.

## 🔄 Reset and New Game

**Reset Button:** Clears the game board, enables all buttons, and resets the game variables.

**New Game Button:** Performs the same reset operation and brings the game board back after the result message.

## 📂 Project Structure

```text
Tic-Tac-Toe Game/
│
├── index.html
├── style.css
├── script.js
├── win.mp3
└── README.md
```

## 🔗 Project Links

- GitHub Repository: [Tic-Tac-Toe Game](https://github.com/AliFaryadDev/js-mastery-journey/tree/main/DOM/Projects/Tic-Tac-Toe%20Game)
- LinkedIn: [Muhammad Ali](https://www.linkedin.com/in/ali-faryad)

## 🎯 My Learning Takeaway

Building this game helped me understand how JavaScript event handling and DOM manipulation work together in an interactive project.

I also improved my understanding of event delegation, conditional logic, and checking multiple winning combinations.

Still learning, still building, and improving one project at a time!

---

**Muhammad Ali**
