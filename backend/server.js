const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb+srv://chandu:Bindu%40varsha939@chandukanakamedala.bo27pqr.mongodb.net/Tracker?retryWrites=true&w=majority&appName=ChanduKanakamedala', { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// Habit Schema
const habitSchema = new mongoose.Schema({
  title: String,
  description: String,
  frequency: String,
  logs: [{ date: String, completed: Boolean }]
});

const Habit = mongoose.model('Habit', habitSchema);

// Routes
app.get('/habits', async (req, res) => {
  const habits = await Habit.find();
  res.json(habits);
});

app.post('/habits', async (req, res) => {
  const newHabit = new Habit(req.body);
  await newHabit.save();
  res.json(newHabit);
});

app.put('/habits/:id', async (req, res) => {
  const habit = await Habit.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(habit);
});

app.listen(5000, () => console.log('Server running on port 5000'));
