const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Task = require('../models/Task');

// CREATE TASK
// POST /api/tasks
router.post('/', async (req, res, next) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body;

        const task = await Task.create({
            title,
            description,
            isCompleted,
            dueDate
        });

        res.status(201).json(task);
    } catch (err) {
        next(err);
    }
});


// READ ALL TASKS
// GET /api/tasks
router.get('/', async (req, res, next) => {
    try {
        const { completed } = req.query;

        let filter = {};

        // Optional filtering
        // GET /api/tasks?completed=true
        if (completed !== undefined) {

            if (completed !== 'true' && completed !== 'false') {
                return res.status(400).json({
                    error: 'Invalid query parameter',
                    message: 'completed must be true or false'
                });
            }

            filter.isCompleted = completed === 'true';
        }

        const tasks = await Task.find(filter).sort({
            createdAt: -1
        });

        res.status(200).json(tasks);

    } catch (err) {
        next(err);
    }
});


// READ INDIVIDUAL TASK
// GET /api/tasks/:id
router.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        // Check whether ID is a valid MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(404).json({
                error: 'Task not found',
                message: 'The provided task ID is invalid'
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                error: 'Task not found',
                message: 'No task exists with the provided ID'
            });
        }

        res.status(200).json(task);

    } catch (err) {
        next(err);
    }
});


// UPDATE TASK
// PUT /api/tasks/:id
router.put('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        // Check whether ID is valid
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(404).json({
                error: 'Task not found',
                message: 'The provided task ID is invalid'
            });
        }

        const { title, description, isCompleted, dueDate } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            {
                title,
                description,
                isCompleted,
                dueDate
            },
            {
                new: true,
                runValidators: true,
                omitUndefined: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                error: 'Task not found',
                message: 'No task exists with the provided ID'
            });
        }

        res.status(200).json(updatedTask);

    } catch (err) {
        next(err);
    }
});


// DELETE TASK
// DELETE /api/tasks/:id
router.delete('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        // Check whether ID is valid
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(404).json({
                error: 'Task not found',
                message: 'The provided task ID is invalid'
            });
        }

        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({
                error: 'Task not found',
                message: 'No task exists with the provided ID'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully',
            task: deletedTask
        });

    } catch (err) {
        next(err);
    }
});

module.exports = router;