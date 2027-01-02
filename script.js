const apiUrl = window.location.origin;
let editingUserId = null;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("user-form").addEventListener("submit", formvalidate);
    document.getElementById("cancel-edit").addEventListener("click", resetForm);
    loadUsers();
});

async function formvalidate(event) {
    event.preventDefault();

    const formData = {
        firstname: document.getElementById("firstname").value,
        lastname: document.getElementById("lastname").value,
        emailid: document.getElementById("emailid").value
    };

    const isEditing = editingUserId !== null;
    if (!isEditing) {
        formData.password = document.getElementById("password").value;
    }

    try {
        const response = await fetch(
            isEditing ? `${apiUrl}/users/${editingUserId}` : `${apiUrl}/register`,
            {
                method: isEditing ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            }
        );
        const result = await response.json();

        if (!response.ok) {
            showMessage(`${response.status}: ${result.message || "The request failed."}`);
            return;
        }

        showMessage(result.message || (isEditing ? "User updated successfully." : "User registered successfully."));
        resetForm();
        await loadUsers();
    } catch (error) {
        console.error("User request failed:", error);
        showMessage("Could not reach the server. Please try again.");
    }
}

async function loadUsers() {
    try {
        const response = await fetch(`${apiUrl}/users`);
        const users = await response.json();
        if (!response.ok) {
            showMessage(`${response.status}: ${users.message || "Could not retrieve users."}`);
            return;
        }

        const userList = document.getElementById("user-list");
        userList.replaceChildren();
        users.forEach((user) => {
            const row = document.createElement("tr");
            const nameCell = document.createElement("td");
            const emailCell = document.createElement("td");
            const actionsCell = document.createElement("td");
            const editButton = document.createElement("button");
            const deleteButton = document.createElement("button");

            nameCell.textContent = `${user.firstname} ${user.lastname}`;
            emailCell.textContent = user.emailid;
            editButton.type = "button";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => beginEdit(user));
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteUser(user.id));
            actionsCell.append(editButton, " ", deleteButton);
            row.append(nameCell, emailCell, actionsCell);
            userList.appendChild(row);
        });
    } catch (error) {
        console.error("User list request failed:", error);
        showMessage("Could not load users. Please try again.");
    }
}

function beginEdit(user) {
    editingUserId = user.id;
    document.getElementById("firstname").value = user.firstname;
    document.getElementById("lastname").value = user.lastname;
    document.getElementById("emailid").value = user.emailid;
    document.getElementById("password").required = false;
    document.getElementById("password").value = "";
    document.getElementById("password").disabled = true;
    document.getElementById("submit-button").textContent = "Save changes";
    document.getElementById("cancel-edit").hidden = false;
    document.getElementById("firstname").focus();
}

async function deleteUser(userId) {
    if (!window.confirm("Delete this user?")) {
        return;
    }

    try {
        const response = await fetch(`${apiUrl}/users/${userId}`, { method: "DELETE" });
        const result = await response.json();
        if (!response.ok) {
            showMessage(`${response.status}: ${result.message || "Could not delete the user."}`);
            return;
        }

        if (editingUserId === userId) {
            resetForm();
        }
        showMessage(result.message || "User deleted successfully.");
        await loadUsers();
    } catch (error) {
        console.error("Delete user request failed:", error);
        showMessage("Could not reach the server. Please try again.");
    }
}

function resetForm() {
    document.forms["reg-frm"].reset();
    editingUserId = null;
    document.getElementById("password").required = true;
    document.getElementById("password").disabled = false;
    document.getElementById("submit-button").textContent = "Register user";
    document.getElementById("cancel-edit").hidden = true;
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}
