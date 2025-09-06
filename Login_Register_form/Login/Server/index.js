const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const EmployeeModel = require('./models/Employee');


const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect('mongodb://0.0.0.0:27017/Login_Register_data', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Registration Route
app.post('/', (req, res) => {
    const { name, email, password } = req.body;

    EmployeeModel.create({ name, email, password })
    .then(employee => res.json(employee))
    .catch(err => res.json(err));
});

app.listen(3001, () => {
    console.log("Server running on port 3001");
});
