const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');

const cors = require('cors');
const port = 3000;
const URI= 'mongodb+srv://uthman:INDOMITABLE@cluster0.mjjgn9u.mongodb.net/?appName=INTERVIEW-TEST';

mongoose
  .connect(process.env.URI || URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Error connecting to MongoDB:', err));

  
  let userSchema = mongoose.Schema({
    email: String,
    password: String,
  });
  
let userModel = mongoose.model('User_tb', userSchema);


app.use(cors());
app.use(express.json());  
app.use(express.urlencoded({ extended: false }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
  
app.get('/Index', (req, res) => {
  res.render('Index');
});

app.get('/', (req, res) => {
  res.redirect('/Index');
});

app.post('/index', (req, res) => {
  const { email, password } = req.body;

  const newUser = new userModel({ email, password });

  newUser.save()
    .then(() => {
      res.status(201).json({ message: 'User created successfully' });
    })
    .catch((err) => {
      console.error('Error creating user:', err);
      res.status(500).json({ error: 'Internal server error' });
    });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});