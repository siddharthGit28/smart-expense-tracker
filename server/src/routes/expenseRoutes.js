import { Router } from "express";
import {
  createExpense,
  deleteExpense,
  getExpense,
  listExpenses,
  updateExpense,
} from "../controllers/expenseController.js";
import validateExpense from "../middleware/validateExpense.js";

const router = Router();

function asyncHandler(handler) {
  return (request, response, next) => {
    Promise.resolve(handler(request, response, next)).catch(next);
  };
}

router
  .route("/")
  .get(asyncHandler(listExpenses))
  .post(validateExpense(), asyncHandler(createExpense));

router
  .route("/:id")
  .get(asyncHandler(getExpense))
  .put(validateExpense(), asyncHandler(updateExpense))
  .delete(asyncHandler(deleteExpense));

export default router;
