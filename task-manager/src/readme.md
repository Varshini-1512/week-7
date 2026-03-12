1️⃣ App.jsx
What to write here:

Only render the TaskManager component.

What NOT to write here:

No state

No logic

No task handling

👉 App is just the entry point.

📁 2️⃣ TaskManager.jsx ⭐ (Most Important File)

This is the brain of your app.

What to write here:

✅ Create and store tasks state
✅ Add task logic
✅ Complete / toggle task logic
✅ Delete task logic
✅ Calculate total tasks count
✅ Calculate completed tasks count
✅ Pass data and functions to children

Why here?

Because:

This component owns the tasks state

The component that owns state must control it

What this file handles conceptually:

When a task is added → update state

When complete is clicked → update state

When delete is clicked → update state

When tasks change → counts automatically recalculate

📁 3️⃣ AddTaskForm.jsx

This file handles only the form UI and validation.

What to write here:

✅ Title input field
✅ Priority dropdown
✅ Validation rules
✅ Show validation error messages
✅ On submit → send task data to TaskManager
✅ Clear form after successful submit

What NOT to write here:

❌ No tasks state
❌ No complete logic
❌ No delete logic
❌ No count calculation

This component only collects data and sends it upward.

📁 4️⃣ TaskList.jsx

This file handles displaying multiple tasks.

What to write here:

✅ Receive tasks as prop
✅ Loop through tasks
✅ Render TaskItem for each task

What NOT to write here:

❌ No state creation
❌ No logic to modify tasks
❌ No counting

It is only responsible for displaying a list.

📁 5️⃣ TaskItem.jsx

This file handles a single task card.

What to write here:

✅ Display task title
✅ Display task priority
✅ Show complete button
✅ Show delete button
✅ Change UI if task is completed

When buttons are clicked:

Call functions received from parent

What NOT to write here:

❌ No tasks state
❌ No filtering
❌ No counting

Only display + trigger actions.

🧠 Final Responsibility Table
File	        Responsibility
App	            Just render TaskManager
TaskManager	    State + all logic + counts
AddTaskForm	    Form + validation
TaskList	    Loop and display tasks
TaskItem	    Display single task + buttons