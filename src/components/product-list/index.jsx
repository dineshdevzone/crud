import React, { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import apiClient from "../../utils/apiClient";

const ProductList = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        try {
            const response = await apiClient.get("/products");
            if(response.data?.result === true){
             setProducts(response.data.product);
            }else if(response.data.result === false){
             console.log("Failed to fetch products");
            } 
        } catch (err) {
            console.log("Failed to fetch products",err);
        }
    };

    const deleteProduct = async (id) => {
        try {
            await apiClient.delete(`/products/${id}`);
            toast.success("Product deleted successfully");
            fetchProducts();
        } catch (err) {
            console.log("Failed to delete product", err);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="container mt-5 box">
            <h3 className="mb-4 text-center">Product Management</h3>
            <Button
                className="mb-3"
                variant="btn btn-secondary"
                onClick={() => navigate("/product-form/add")}
            >
                + Add Product
            </Button>

            <Table bordered hover responsive className="mt-3 text-center">
                <thead className="table-dark">
                    <tr>
                        <th>Id</th>
                        <th>Branch Name</th>
                        <th>Email</th>
                        <th>Product Name</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.length > 0 ? (
                        products.map((item, index) => (
                            <tr key={item._id}>
                                <td>{index + 1}</td>
                                <td>{item.branchName}</td>
                                <td>{item.email}</td>
                                <td>{item.name}</td>
                                <td>
                                    <Button variant="warning" size="sm" onClick={() => navigate(`/product-form/edit/${item._id}`)}>
                                        Edit
                                    </Button>{" "}
                                    <Button variant="danger" size="sm" onClick={() => deleteProduct(item._id)}>
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No products found</td>
                        </tr>
                    )}
                </tbody>
            </Table>
        </div>
    );
};

export default ProductList;
