import mongoose from "mongoose";
import Expense from "../models/Expense.js";

async function listExpenses(_request, response) {
  const expenses = await Expense.find().sort({ expenseDate: -1, createdAt: -1 });
  response.json(expenses);
}

async function createExpense(request, response) {
  const expense = await Expense.create(request.body);
  response.status(201).json(expense);
}

async function getExpense(request, response, next) {
  if (!mongoose.isValidObjectId(request.params.id)) {
    const error = new Error("Invalid expense ID");
    error.status = 400;
    return next(error);
  }

  const expense = await Expense.findById(request.params.id);
  if (!expense) {
    const error = new Error("Expense not found");
    error.status = 404;
    return next(error);
  }

  response.json(expense);
}

async function updateExpense(request, response, next) {
  if (!mongoose.isValidObjectId(request.params.id)) {
    const error = new Error("Invalid expense ID");
    error.status = 400;
    return next(error);
  }

  const expense = await Expense.findById(request.params.id);
  if (!expense) {
    const error = new Error("Expense not found");
    error.status = 404;
    return next(error);
  }

  Object.assign(expense, request.body);
  await expense.save();
  response.json(expense);
}

async function deleteExpense(request, response, next) {
  if (!mongoose.isValidObjectId(request.params.id)) {
    const error = new Error("Invalid expense ID");
    error.status = 400;
    return next(error);
  }

  const expense = await Expense.findByIdAndDelete(request.params.id);
  if (!expense) {
    const error = new Error("Expense not found");
    error.status = 404;
    return next(error);
  }

  response.status(204).end();
}

export { createExpense, deleteExpense, getExpense, listExpenses, updateExpense };
