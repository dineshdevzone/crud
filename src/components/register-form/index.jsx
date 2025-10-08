import React from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { patterns, message } from "../../utils/constants";
import { useForm } from "react-hook-form";
import apiClient from "../../utils/apiClient";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, reset, formState: { errors }, } = useForm({ defaultValues: { name: "", email: "" }, });

  const onSubmit = async (data) => {
    const response = await apiClient.post("/register", data);
    if (response?.data?.result === true) {
      toast.success(response.data.message);
      reset();
      navigate("/login")
    } else if (response?.data?.result === false) {
      toast.error(response.data.message);
    }
  };

  return (
    <Container fluid className="d-flex align-items-center justify-content-center vh-100 box">
      <Row className="bg-white rounded p-4 shadow-lg w-100" style={{ maxWidth: 600 }}>
        <Col lg={12}>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              {/* Email Field */}
              <Col lg={12} md={6}>
                <Form.Group className="mb-3" controlId="formGroupEmail">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter Email"
                    {...register("email", {
                      required: `Email ${message.isReq}`,
                      pattern: {
                        value: patterns.email,
                        message: message.email,
                      },
                    })}
                  />
                  {errors.email && (
                    <small className="text-danger">{errors.email.message}</small>
                  )}
                </Form.Group>
              </Col>

              <Col lg={12} md={6}>
                <Form.Group className="mb-3" controlId="formGroupPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter Password"
                    {...register("password", {
                      required: `Password ${message.isReq}`,
                      // pattern: { value: patterns.password, message: message.password },
                    })}
                  />
                  {errors.password && <small className="text-danger">{errors.password.message}</small>}
                </Form.Group>
              </Col>
            </Row>

            <Button type="submit" variant="primary" className="w-100">
              Register
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
