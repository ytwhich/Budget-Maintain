import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

const Budget = ({ budget, setBudget }) => {
  const [value, setValue] = useState(budget);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value < 0) return;
    setBudget(Number(value));
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4 p-3 border rounded bg-light">
      <Form.Group className="mb-3">
        <Form.Label>Set Monthly Budget (₹)</Form.Label>
        <Form.Control
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </Form.Group>
      <Button variant="primary" type="submit" className="w-100">
        Save Budget
      </Button>
    </Form>
  );
};

export default Budget;
