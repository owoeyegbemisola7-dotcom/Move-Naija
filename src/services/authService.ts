import { apiRequest } from "./api";

// Define the data required for registration
export interface RegisterData {
    fullName: string;
    email: string;
    password: string;
}

// Register a new user
export async function registerUser(userData: RegisterData) {
    const response = await apiRequest("/api/v1/auth/register", {
        method: "POST",
        body: JSON.stringify(userData),
    });

    return response;
}
