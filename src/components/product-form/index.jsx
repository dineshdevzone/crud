import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import apiClient from "../../utils/apiClient";

const ProductForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { register, handleSubmit, reset, setValue, formState: { errors }, } = useForm();

    const onSubmit = async (data) => {
        try {
            if (id) {
                await apiClient.put(`/products/${id}`, data);
                toast.success("Product updated successfully");
                navigate('/product/list');
            } else {
                await apiClient.post("/products", data);
                toast.success("Product added successfully");
            }
            reset();
            fetchProductById();
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
        }
    };

    const fetchProductById = async () => {
        try {
            const response = await apiClient.get(`/products/${id}`);
            setValue("branchName", response.data.product.branchName);
            setValue("email", response.data.product.email);
            setValue("name", response.data.product.name);
        } catch (err) {
            console.log("Error fetch user: ", err);
        }
    }

    useEffect(() => {
        if (id) {
            fetchProductById();
        } else {
            reset();
        }
    }, [id, setValue])

    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={10} lg={8}>
                    <div className="p-4 border rounded shadow-sm bg-light">
                        <h4 className="mb-4 text-center text-primary fw-bold">
                            {id ? "Update Product" : "Add New Product"}
                        </h4>
                        <Form onSubmit={handleSubmit(onSubmit)}>
                            <Row>
                                <Col lg={12} md={12}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Branch Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Enter branch name"
                                            {...register("branchName", {
                                                required: "Branch name is required",
                                            })}
                                        />
                                        {errors.branchName && (
                                            <small className="text-danger">
                                                {errors.branchName.message}
                                            </small>
                                        )}
                                    </Form.Group>
                                </Col>

                                <Col lg={12} md={12}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Email</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="Enter email"
                                            {...register("email", {
                                                required: "Email is required",
                                                pattern: {
                                                    value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                                                    message: "Invalid email format",
                                                },
                                            })}
                                        />
                                        {errors.email && (
                                            <small className="text-danger">
                                                {errors.email.message}
                                            </small>
                                        )}
                                    </Form.Group>
                                </Col>

                                <Col lg={12} md={12}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Product Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Enter product name"
                                            {...register("name", {
                                                required: "Product name is required",
                                            })}
                                        />
                                        {errors.name && (
                                            <small className="text-danger">
                                                {errors.name.message}
                                            </small>
                                        )}
                                    </Form.Group>
                                </Col>
                            </Row>

                            <div className="text-center mt-4">
                                <Button type="submit" variant="btn btn-success" className="px-5">
                                    {id ? "Update Product" : "Add Product"}
                                </Button>
                            </div>
                        </Form>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default ProductForm;
