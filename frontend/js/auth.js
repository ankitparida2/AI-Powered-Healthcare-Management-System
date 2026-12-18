// Registration Form
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const fullName = registerForm.elements["full_name"].value;
    const email = registerForm.elements["email"].value;
    const phone = registerForm.elements["phone"].value;
    const role = registerForm.elements["role"].value;
    const password = registerForm.elements["password"].value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Check password
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/accounts/register/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    full_name: fullName,
                    email: email,
                    phone: phone,
                    role: role,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Registration failed.");
        }

        alert(data.message);
        registerForm.reset();

    } catch (error) {

        alert(error.message);

    }

});
// Login Form
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = loginForm.elements["email"].value;
    const password = loginForm.elements["password"].value;

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/accounts/login/",
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Login failed.");
        }

        alert("Welcome " + data.name + "! " + data.message);

    } catch (error) {

        alert(error.message);

    }

});