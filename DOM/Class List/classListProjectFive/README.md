
# FAQ Accordion

This is a simple FAQ Accordion project built using HTML, CSS, and JavaScript.

It displays a list of frequently asked questions. When a user clicks on a question, its answer appears. Clicking the same question again hides the answer.

## How It Works

The project uses JavaScript to show and hide answers without reloading the page.

Each question has an answer inside a paragraph element. By default, all answers are hidden using CSS. When a question is clicked, JavaScript adds or removes an `active` class from its related answer.

## HTML Structure

Each FAQ item contains two main elements:

- `<h3>` for the question.
- `<p>` for the answer.

The answer paragraph has a `para` class, which is used to control its visibility.

```html
<div class="midAccord">
    <div>
        <h3>What is an accordion?</h3>
        <p class="para">
            An accordion is a collapsible UI component.
        </p>
    </div>
</div>
```

## CSS Explanation

First, all answers are hidden using `display: none`.

```css
.para {
    display: none;
}
```

We use an `active` class to display the answer.

```css
.active {
    display: block;
}
```

When JavaScript adds the `active` class, the answer becomes visible. When it removes the class, the answer becomes hidden again.

## JavaScript Explanation

Here is the JavaScript code used in this project:

```javascript
const dropdown = document.querySelectorAll(".midAccord h3");

dropdown.forEach((item, index) => {
    item.addEventListener("click", () => {
        item.nextElementSibling.classList.toggle("active");
    });
});
```

Let's understand it step by step.

### 1. Selecting All Questions

```javascript
const dropdown = document.querySelectorAll(".midAccord h3");
```

`querySelectorAll()` selects all `<h3>` elements inside the `.midAccord` container.

We store these elements in a variable named `dropdown`.

### 2. Looping Through Questions

```javascript
dropdown.forEach((item, index) => {

});
```

`forEach()` runs a function for every selected question.

- `item` represents the current question.
- `index` represents its position in the list.

This allows us to add an event listener to every question.

### 3. Adding a Click Event

```javascript
item.addEventListener("click", () => {

});
```

`addEventListener()` waits for the user to click on a question.

When a question is clicked, the function inside it runs.

### 4. Selecting the Related Answer

```javascript
item.nextElementSibling
```

`nextElementSibling` selects the next HTML element after the current question.

In our HTML structure, the next element after `<h3>` is the answer paragraph `<p>`.

This helps us target the correct answer without selecting all paragraphs separately.

### 5. Toggling the Active Class

```javascript
item.nextElementSibling.classList.toggle("active");
```

`classList.toggle()` adds the `active` class if it is not present and removes it if it already exists.

- First click: Answer becomes visible.
- Second click: Answer becomes hidden.

This is the main logic behind our accordion.

## Important JavaScript Concepts

| Method / Property | Purpose |
|---|---|
| `querySelectorAll()` | Selects all matching elements. |
| `forEach()` | Loops through selected elements. |
| `addEventListener()` | Handles click events. |
| `nextElementSibling` | Selects the next HTML element. |
| `classList.toggle()` | Adds or removes a class. |

## What I Learned

While building this project, I practiced selecting multiple DOM elements, handling click events, navigating between sibling elements, and changing CSS classes using JavaScript.

## Author

**Muhammad Ali**
