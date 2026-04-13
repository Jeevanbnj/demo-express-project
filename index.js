const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

//mangoDB Connection Code
mongoose.connect('mongodb://localhost:27017/taskDB')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

const logger = require('./middleware/logger')
app.use(logger);

const taskRoutes = require('./routes/taskRoutes');
app.use('/api/tasks', taskRoutes);

//Error handling middleware
app.use((err, req, res, next) => {
    res.status(500).json({
        message: err.message
    });

});


app.listen(3000, () => {
    console.log('Server is running on port http://localhost:3000');
});