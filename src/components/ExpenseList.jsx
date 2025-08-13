import React from "react";
import { Table, Button, Badge } from "react-bootstrap";

const ExpenseList = ({ expenses, deleteExpense, totalExpenses, budget }) => {
  return (
    <div className="p-3 border rounded bg-light">
      <h5>
        Expenses List{" "}
        <Badge bg={totalExpenses > budget ? "danger" : "secondary"}>
          Total: ₹{totalExpenses}
        </Badge>
      </h5>

      {expenses.length === 0 ? (
        <p className="text-muted mt-3">No expenses added yet.</p>
      ) : (
        <Table striped bordered hover responsive className="mt-3">
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((exp) => (
              <tr key={exp.id}>
                <td>{exp.title}</td>
                <td>₹{exp.amount}</td>
                <td>{exp.category}</td>
                <td>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => deleteExpense(exp.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default ExpenseList;
