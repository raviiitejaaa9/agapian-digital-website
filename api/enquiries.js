
const API_URL = "http://localhost:5555";

export const createEnquiry = async (data) => {

    const response = await fetch(
        `${API_URL}/api/enquiries/create`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to submit enquiry");
    }

    return result;
};
