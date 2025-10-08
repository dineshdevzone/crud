import React, { useEffect } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { patterns, message } from "../../utils/constants";
import { useForm } from "react-hook-form";
import apiClient from "../../utils/apiClient";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const Login = () => {
  const navigate = useNavigate();
  console.log("navigate:", navigate)
  const { register, handleSubmit, reset, formState: { errors }, } = useForm();

  const onSubmit = async (data) => {
    const response = await apiClient.post("/login", data);
    if (response?.data?.result === true) {
      localStorage.setItem("token", response.data.token);
      toast.success(response.data.message);
      navigate("/product/list");
      reset();
    } else if (response?.data?.result === false) {
      toast.error(response.data.message);
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center vh-100">
      <Row className="bg-white p-4 rounded shadow-lg w-100" style={{ maxWidth: 600 }}>
        <Col>
          <h3 className="text-center mb-3">Login</h3>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter Email"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && <small className="text-danger">{errors.email.message}</small>}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter Password"
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && <small className="text-danger">{errors.password.message}</small>}
            </Form.Group>

            <Button type="submit" className="w-100" variant="primary">Login</Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
