
"use strict";

const test = require("node:test");
const assert = require("node:assert");

const TaskManager = require("../taskManager");

/* Test 1: Add Task */

test("Add a new task", () => {

    const tasks = TaskManager.addTask(
        [],
        "Study JavaScript",
        "High",
        1
    );

    assert.equal(tasks.length, 1);
    assert.equal(tasks[0].title, "Study JavaScript");
    assert.equal(tasks[0].priority, "High");
    assert.equal(tasks[0].completed, false);
});

/* Test 2: Reject an empty task */

test("Do not add an empty task", () => {

    const tasks = TaskManager.addTask([], "   ", "Medium", 2);

    assert.equal(tasks.length, 0);
});

/* Test 3: Complete Task */

test("Mark a task as completed", () => {

    const originalTasks = [
        {
            id: 1,
            title: "Study",
            priority: "High",
            completed: false
        }
    ];

    const tasks = TaskManager.toggleTask(originalTasks, 1);

    assert.equal(tasks[0].completed, true);
});

/* Test 4: Undo Task */

test("Undo a completed task", () => {

    const originalTasks = [
        {
            id: 1,
            title: "Study",
            priority: "High",
            completed: true
        }
    ];

    const tasks = TaskManager.toggleTask(originalTasks, 1);

    assert.equal(tasks[0].completed, false);
});

/* Test 5: Delete Task */

test("Delete a task", () => {

    const originalTasks = [
        { id: 1, title: "Study", priority: "High", completed: false },
        { id: 2, title: "Read", priority: "Low", completed: false }
    ];

    const tasks = TaskManager.deleteTask(originalTasks, 1);

    assert.equal(tasks.length, 1);
    assert.equal(tasks[0].id, 2);
});

/* Test 6: Modify Task */

test("Modify a task title", () => {

    const originalTasks = [
        { id: 1, title: "Old title", priority: "Medium", completed: false }
    ];

    const tasks = TaskManager.updateTask(originalTasks, 1, "New title");

    assert.equal(tasks[0].title, "New title");
});

/* Test 7: Remove extra spaces from task title */

test("Trim spaces from task title", () => {

    const tasks = TaskManager.addTask(
        [],
        "   Study JavaScript   ",
        "High",
        7
    );

    assert.equal(tasks[0].title, "Study JavaScript");
});