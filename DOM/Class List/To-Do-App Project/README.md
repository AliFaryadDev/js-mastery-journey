
# Day 13/100 - JavaScript To-Do App

I built a To-Do App using HTML, CSS, and vanilla JavaScript.

This project helped me practise DOM manipulation by bringing different JavaScript concepts together in one application.

## Features

- Add new tasks by pressing Enter.
- Edit existing tasks using an edit modal.
- Delete tasks with a confirmation modal.
- Cancel edit and delete actions.
- Create new tasks by cloning a demo element.

## JavaScript Concepts I Practised

### 1. Selecting DOM Elements

Used `document.querySelector()` to select inputs, buttons, task elements, and modals.

### 2. Keyboard Events

Used `keydown` and `event.key` to detect when the user presses Enter to add a new task.

### 3. cloneNode()

Used `cloneNode(true)` to copy the demo task element, including its child elements.

```javascript
clone = demoList.cloneNode(true);
```

### 4. classList

Used `classList.add()` and `classList.remove()` to show and hide tasks and modals.

### 5. currentTarget and closest()

Used `event.currentTarget` to identify the button that triggered the event and `closest()` to find its parent task element.

```javascript
itemToDelete = event.currentTarget.closest('.demo-list');
```

### 6. Editing Tasks

Stored the selected task element in `itemToEdit`, displayed its existing text in the edit input, and updated the task when Save was clicked.

### 7. Delete Confirmation Modal

Created a confirmation modal to prevent accidental task deletion. Users can confirm or cancel the action.

### 8. Event Handling

Used `addEventListener()` to handle button clicks and keyboard events.

## What I Learned

The most useful part of this project was combining different DOM concepts to build working features.

I got more practice with cloning elements, event handling, DOM traversing, and selecting specific elements using `closest()`.

I am still learning and will continue improving this project as I practise more JavaScript.

## Project Link

[View To-Do App on GitHub](https://github.com/AliFaryadDev/js-mastery-journey/tree/main/DOM/Class%20List/To-Do-App%20Project)

## Connect with Me

[LinkedIn - Muhammad Ali](https://www.linkedin.com/in/ali-faryad?utm_source=share_via&utm_content=profile&utm_medium=member_android)

---

**Muhammad Ali**
