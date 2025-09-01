const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect('mongodb+srv://siranjeeviscs23_db_user:Hg6qIckB2vYbkhfm@cluster0.qyewbct.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',{

    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));
const expenseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    amount: { type: Number, required: true },
});
const Expense = mongoose.model('Expense', expenseSchema);


app.post('/addExpense', insertExpense);
app.get('/getAllData', getAllData);

app.delete('/deleteExpense', deleteExpense);

app.put('/editExpense', editExpense);

async function editExpense(req, res) {
    try {
        const { id, title, amount } = req.body;
        await Expense.findByIdAndUpdate(id, { title, amount }, { new: true });
        res.send('Expense updated');
    } catch (err) {
        res.status(500).send('Server error');
    }
}


async function deleteExpense(req, res) {
    try {
        const { id } = req.body;
        await Expense.findByIdAndDelete(id);
        res.send('Expense deleted');
    } catch (err) {
        res.status(500).send('Server error');
    }
}
async function insertExpense(req, res) {
    try {
        const expense = new Expense(req.body);

        await expense.save();
        res.status(201).send('Expense added');
    } catch (err) {
        res.status(400).send('Server error');
    }
}

async function getAllData(req, res) {

    try {
        const expenses = await Expense.find();
        res.send(expenses);
    } catch (err) {
        res.status(500).send('Server error');
    }

}
app.listen(3000);



