"use strict";

(function (root) {

    function addTask(tasks, title, priority = "Medium", id = Date.now()) {
        if (!title || !title.trim()) return tasks;

        return [
            ...tasks,
            {
                id,
                title: title.trim(),
                priority,
                completed: false
            }
        ];
    }

    // Shared helper to update a task by its ID
    function updateTaskById(tasks, id, updateFunction) {
        return tasks.map(task =>
            task.id === id
                ? { ...task, ...updateFunction(task) }
                : task
        );
    }

    function toggleTask(tasks, id) {
        return updateTaskById(tasks, id, task => ({
            completed: !task.completed
        }));
    }

    function deleteTask(tasks, id) {
        return tasks.filter(task => task.id !== id);
    }

    function updateTask(tasks, id, newTitle) {
        if (!newTitle || !newTitle.trim()) return tasks;

        return updateTaskById(tasks, id, () => ({
            title: newTitle.trim()
        }));
    }

    const TaskManager = {
        addTask,
        toggleTask,
        deleteTask,
        updateTask
    };

    if (typeof module !== "undefined" && module.exports) {
        module.exports = TaskManager;
    }

    root.TaskManager = TaskManager;

})(globalThis);