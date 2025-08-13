import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

const categories = ["Food", "Travel", "Shopping", "Bills", "Other"];

const Expense = ({ addExpense }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(categories[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || amount <= 0) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
      category,
    };

    addExpense(newExpense);
    setTitle("");
    setAmount("");
  };

  return (
    <Form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
      <Form.Group className="mb-3">
        <Form.Label>Expense Title</Form.Label>
        <Form.Control
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Grocery shopping"
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Amount (₹)</Form.Label>
        <Form.Control
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Category</Form.Label>
        <Form.Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Button type="submit" variant="success" className="w-100 border-border-rounded">
        Add Expense
      </Button>
    </Form>
  );
};

export default Expense;
