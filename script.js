
// Get HTML elements
const subjectInput = document.getElementById("subject-input");
const addSubjectBtn = document.getElementById("add-subject-btn");
const subjectList = document.getElementById("subject-list");
const subjectCount = document.getElementById("subject-count");

// Load saved subjects from LocalStorage
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

// Function to add a subject
function addSubject() {
    const subjectName = subjectInput.value.trim();

    if (subjectName === "") {
        alert("Please enter a subject name!");
        return;
    }

    if (subjects.includes(subjectName)) {
        alert("Subject already exists!");
        return;
    }

    subjects.push(subjectName);

    // Save subjects in LocalStorage
    localStorage.setItem("subjects", JSON.stringify(subjects));

    displaySubjects();
    subjectInput.value = "";
}

// Function to display subjects
function displaySubjects() {
    subjectList.innerHTML = "";

    subjects.forEach(function(subject) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = subject;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-subject";

        deleteBtn.addEventListener("click", function() {
            subjects = subjects.filter(function(item) {
                return item !== subject;
            });

            localStorage.setItem("subjects", JSON.stringify(subjects));
            displaySubjects();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        subjectList.appendChild(li);
    });

    updateSubjectCount();
}

// Update subject count
function updateSubjectCount() {
    subjectCount.textContent = subjects.length;
}

// Add button event
addSubjectBtn.addEventListener("click", addSubject);

// Display saved subjects when the website opens
displaySubjects();

// Get task HTML elements
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const taskPriority = document.getElementById("task-priority");
const taskCount = document.getElementById("task-count");
const completedCount = document.getElementById("completed-count");

// Create an empty tasks array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Function to add a task
function addTask() {

    // Get the entered task
    const taskName = taskInput.value.trim();

    // Check empty input
    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

   const task = {
    id: Date.now(),
    name: taskName,
    completed: false,
    priority: taskPriority.value
};
    // Add task to array
tasks.push(task);

// Save tasks in LocalStorage
localStorage.setItem("tasks", JSON.stringify(tasks));

// Display tasks
displayTasks();

// Clear input
taskInput.value = "";
}

// Function to display tasks
function displayTasks() {

    // Clear previous list
    taskList.innerHTML = "";

    // Display every task
    tasks.forEach(function(task) {

        // Create list item
        const li = document.createElement("li");

        // Create checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;

        // Create task text
        const span = document.createElement("span");
        span.textContent = task.name;
        span.className = "task-text";
        // Create priority label
const priority = document.createElement("span");

priority.textContent = task.priority || "Medium";

priority.className = "task-priority-label";

        // Show completed style
        if (task.completed) {
            span.classList.add("completed");
        }

        checkbox.addEventListener("change", function() {
    task.completed = checkbox.checked;

    // Save updated task status
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
});

        // Create delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-task";
deleteBtn.addEventListener("click", function() {

    tasks = tasks.filter(function(item) {
        return item.id !== task.id;
    });

    // Save updated tasks
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
});

        // Add elements to list item
        // Add elements to list item
li.appendChild(checkbox);
li.appendChild(span);
li.appendChild(priority);
li.appendChild(deleteBtn);

        // Add list item to website
        taskList.appendChild(li);

    });

    // Update dashboard counts
    updateTaskCounts();
}


function updateTaskCounts() {

    // Dashboard counts
    taskCount.textContent = tasks.length;

    const completedTasks = tasks.filter(function(task) {
        return task.completed;
    });

    completedCount.textContent = completedTasks.length;

    // Study progress
    updateProgress();
}

// Add task button click event
addTaskBtn.addEventListener("click", addTask);
// Get timetable HTML elements
const scheduleSubject = document.getElementById("schedule-subject");
const scheduleTopic = document.getElementById("schedule-topic");
const scheduleDay = document.getElementById("schedule-day");
const scheduleTime = document.getElementById("schedule-time");
const addScheduleBtn = document.getElementById("add-schedule-btn");
const timetableList = document.getElementById("timetable-list");
// Load saved schedules
let schedules = JSON.parse(localStorage.getItem("schedules")) || [];

// Add a schedule
function addSchedule() {
    const subject = scheduleSubject.value.trim();
    const topic = scheduleTopic.value.trim();
    const day = scheduleDay.value;
    const time = scheduleTime.value;

    if (subject === "" || topic === "" || day === "" || time === "") {
        alert("Please fill all the timetable fields!");
        return;
    }

    const schedule = {
        id: Date.now(),
        subject: subject,
        topic: topic,
        day: day,
        time: time
    };

    schedules.push(schedule);

    localStorage.setItem("schedules", JSON.stringify(schedules));

    displaySchedules();

    scheduleSubject.value = "";
    scheduleTopic.value = "";
    scheduleDay.value = "";
    scheduleTime.value = "";
}

// Display schedules
function displaySchedules() {
    timetableList.innerHTML = "";

    schedules.forEach(function(schedule) {
        const li = document.createElement("li");

        const details = document.createElement("span");

        details.textContent =
            schedule.day + " | " +
            schedule.time + " | " +
            schedule.subject + " - " +
            schedule.topic;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-schedule";

        deleteBtn.addEventListener("click", function() {
            schedules = schedules.filter(function(item) {
                return item.id !== schedule.id;
            });

            localStorage.setItem("schedules", JSON.stringify(schedules));

            displaySchedules();
        });

        li.appendChild(details);
        li.appendChild(deleteBtn);

        timetableList.appendChild(li);
    });
}

// Button click event
addScheduleBtn.addEventListener("click", addSchedule);

// Display saved schedules when website opens
displaySchedules();
// Get exam HTML elements
const examName = document.getElementById("exam-name");
const examDate = document.getElementById("exam-date");
const addExamBtn = document.getElementById("add-exam-btn");
const examList = document.getElementById("exam-list");

// Load saved exams
let exams = JSON.parse(localStorage.getItem("exams")) || [];

// Add exam
function addExam() {
    const name = examName.value.trim();
    const date = examDate.value;

    if (name === "" || date === "") {
        alert("Please enter exam name and date!");
        return;
    }

    const exam = {
        id: Date.now(),
        name: name,
        date: date
    };

    exams.push(exam);

    localStorage.setItem("exams", JSON.stringify(exams));

    displayExams();

    examName.value = "";
    examDate.value = "";
}

// Display exams
function displayExams() {
    examList.innerHTML = "";

    exams.forEach(function(exam) {
        const li = document.createElement("li");

        const details = document.createElement("span");

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const examDay = new Date(exam.date + "T00:00:00");

        const difference = Math.ceil(
            (examDay - today) / (1000 * 60 * 60 * 24)
        );

        let message;

        if (difference > 0) {
            message = difference + " days left";
        } else if (difference === 0) {
            message = "Exam is today!";
        } else {
            message = "Exam completed";
        }

        details.textContent =
            exam.name + " | " + exam.date + " | " + message;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-exam";

        deleteBtn.addEventListener("click", function() {
            exams = exams.filter(function(item) {
                return item.id !== exam.id;
            });

            localStorage.setItem("exams", JSON.stringify(exams));

            displayExams();
        });

        li.appendChild(details);
        li.appendChild(deleteBtn);

        examList.appendChild(li);
    });
}

// Button event
addExamBtn.addEventListener("click", addExam);

// Show saved exams
displayExams();
// Get progress elements
const progressTotal = document.getElementById("progress-total");
const progressCompleted = document.getElementById("progress-completed");
const progressPending = document.getElementById("progress-pending");
const progressPercentage = document.getElementById("progress-percentage");
const progressFill = document.getElementById("progress-fill");
// Function to update study progress
function updateProgress() {

    // Get tasks from the same task array
    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    progressTotal.textContent = total;
    progressCompleted.textContent = completed;
    progressPending.textContent = pending;

    progressPercentage.textContent = percentage + "%";

    progressFill.style.width = percentage + "%";
}
// Display saved tasks when website opens
displayTasks();
// Reset all data
const resetBtn = document.getElementById("reset-btn");

resetBtn.addEventListener("click", function() {

    const confirmReset = confirm("Are you sure you want to delete all your data?");

    if (confirmReset) {

        localStorage.clear();

        location.reload();

    }

});
// Dark Mode and Light Mode

document.addEventListener("DOMContentLoaded", function() {

    const themeBtn = document.getElementById("theme-btn");

    if (!themeBtn) {
        console.log("Theme button not found!");
        return;
    }

    document.body.classList.add("light-mode");

    themeBtn.addEventListener("click", function() {

        if (document.body.classList.contains("light-mode")) {

            document.body.classList.replace("light-mode", "dark-mode");
            themeBtn.textContent = "☀️";

        } else {

            document.body.classList.replace("dark-mode", "light-mode");
            themeBtn.textContent = "🌙";

        }

    });

});