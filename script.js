async function formvalidate(event) {
    event.preventDefault();

    const formData = {
        firstname: document.getElementById("firstname").value,
        lastname: document.getElementById("lastname").value,
        emailid: document.getElementById("emailid").value,
        password: document.getElementById("password").value
    };

    try {
        const response = await fetch("http://localhost:3001/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });
        const result = await response.json();

        if (!response.ok) {
            alert(`${response.status}: ${result.message || "Registration failed."}`);
            return;
        }

        alert(`${response.status}: ${result.message || "User registered successfully."}`);
        document.forms["reg-frm"].reset();
    } catch (error) {
        console.error("Registration request failed:", error);
        alert("Could not reach the server. Please try again.");
    }
}
