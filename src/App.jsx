import React, { useState, useEffect } from "react";
import { Container, Row, Col, Alert } from "react-bootstrap";
import Budget from "./components/Budget";
import Expense from "./components/Expense";
import ExpenseList from "./components/ExpenseList";

const App = () => {
  const [budget, setBudget] = useState(() => {
    return JSON.parse(localStorage.getItem("budget")) || 0;
  });
  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem("expenses")) || [];
  });

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  useEffect(() => {
    localStorage.setItem("budget", JSON.stringify(budget));
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [budget, expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  return (
    <Container className="py-4">
        <h2 className="text-center text-danger ">Budget Management</h2>
        
      {totalExpenses > budget && budget > 0 && (
        <Alert variant="danger">
          🚨 Budget exceeded! You have spent ₹{totalExpenses - budget} more than your limit.
        </Alert>
      )}

      <Row>
        <Col md={4}>
          <Budget budget={budget} setBudget={setBudget} />
          <Expense addExpense={addExpense} />
        </Col>
        <Col md={8}>
          <ExpenseList
            expenses={expenses}
            deleteExpense={deleteExpense}
            totalExpenses={totalExpenses}
            budget={budget}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default App;
