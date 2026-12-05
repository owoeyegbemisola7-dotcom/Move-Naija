// Main API URL
const BASE_URL = "https://movenaija.onrender.com";

// Reusable function for making API requests
export async function apiRequest(endpoint: string, options: RequestInit = {}) {
    const url = `${BASE_URL}${endpoint}`;
    console.log("REQUEST URL:", url);
    console.log("REQUEST METHOD:", options.method);

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const data = await response.json();

    if (!response.ok)
        throw new Error(
            data.message || "Something went wrong. Please try again",
        );

    return data;
}
