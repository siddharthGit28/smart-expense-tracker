const requiredFields = ["title", "amount", "category", "expenseDate"];
const allowedFields = new Set([...requiredFields, "description"]);

function validateExpense(requireAllFields = true) {
  return (request, response, next) => {
    const body = request.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return response.status(400).json({ error: "Request body must be an object" });
    }

    const unknownFields = Object.keys(body).filter((key) => !allowedFields.has(key));
    if (unknownFields.length > 0) {
      return response.status(400).json({ error: `Unknown field: ${unknownFields[0]}` });
    }

    const fieldsToRequire = requireAllFields
      ? requiredFields
      : requiredFields.filter((field) => Object.hasOwn(body, field));
    const missingField = fieldsToRequire.find(
      (field) => !Object.hasOwn(body, field) || body[field] === null || body[field] === "",
    );
    if (missingField) {
      return response.status(400).json({ error: `${missingField} is required` });
    }

    if (Object.hasOwn(body, "title") && (typeof body.title !== "string" || !body.title.trim())) {
      return response.status(400).json({ error: "title must be a non-empty string" });
    }

    if (Object.hasOwn(body, "category") && (typeof body.category !== "string" || !body.category.trim())) {
      return response.status(400).json({ error: "category must be a non-empty string" });
    }

    if (
      Object.hasOwn(body, "amount") &&
      (typeof body.amount !== "number" || !Number.isFinite(body.amount) || body.amount <= 0)
    ) {
      return response.status(400).json({ error: "amount must be a positive number" });
    }

    if (Object.hasOwn(body, "expenseDate")) {
      const date = body.expenseDate;
      if ((typeof date !== "string" && !(date instanceof Date)) || Number.isNaN(Date.parse(date))) {
        return response.status(400).json({ error: "expenseDate must be a valid date" });
      }
    }

    if (Object.hasOwn(body, "description") && typeof body.description !== "string") {
      return response.status(400).json({ error: "description must be a string" });
    }

    next();
  };
}

export default validateExpense;
