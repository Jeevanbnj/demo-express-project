const express =  require('express');
const router =  express.Router();

const Task = require('../models/task');


//GET API-HTTP method to get all tasks (Read API)
router.get('/' , async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

router.get('/:id' , async (req, res) => {
    const task = await Task.findById(req.params.id);
    if(!task){
        return res.status(404).json({message: 'Task not found'});
    }
    res.json(task);
});

//POST API-HTTP method to create a new task (Create API)
router.post('/', async (req , res) => {
    const task = new Task(req.body);
    await task.save();

    res.json({
        message: 'Task added successfully', task });
});

//PUT API-HTTP method to update a task (Update API)
router.put('/:id', async (req, res) => {
    const task = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    res.json({
        message: 'Task updated successfully',
        task
    });
});

//DELETE API-HTTP method to delete a task (Delete API)
router.delete('/:id', async(req, res) => {
    await Task.findByIdAndDelete(req.params.id);

    res.json({
        message: 'Task deleted successfully',
    });

});

module.exports = router;