const Expense = require("../models/Expense");

exports.addExpense = async (req, res, next) => {
  try {
    const expense = await Expense.create(req.body);
    res.status(201).json(expense);
  } catch (error) {
    next(error);
  }
};

exports.getExpenses = async (req, res, next) => {
  try {
    const expenses = await Expense.findAll();
    res.json(expenses);
  } catch (error) {
    next(error);
  }
};

exports.deleteExpense = async (req, res, next) => {
  try {
    await Expense.destroy({
      where: { id: req.params.id },
    });
    res.json({ message: "Expense deleted" });
  } catch (error) {
    next(error);
  }
};

exports.updateExpense = async (req, res, next) => {
  try {
    await Expense.update(req.body, {
      where: { id: req.params.id },
    });
    res.json({ message: "Expense updated" });
  } catch (error) {
    next(error);
  }
};
