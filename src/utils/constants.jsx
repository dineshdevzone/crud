const BASE_URL = import.meta.env.VITE_REACT_APP_BASE_URL;

export const message = {
    isReq: "is required",
    name: "Only alphanumeric are allowed",
    invEmail: "Invalid email address",
    password: "Password must be at least 8 characters and include uppercase, lowercase, numbers and special characters",
}

export const patterns = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    name: /^(?!\s)[a-zA-Z0-9\s]+$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
}