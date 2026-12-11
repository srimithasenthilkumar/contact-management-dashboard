const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    formStatus.textContent = "Submitting...";
    formStatus.className = "status";
    submitBtn.disabled = true;

    const contact = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    try {
        const response = await fetch("/contacts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(contact)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || "Unable to submit the form.");
        }

        await response.json();
        contactForm.reset();
        formStatus.textContent = "Your message was submitted successfully!";
        formStatus.className = "status success";
    } catch (error) {
        formStatus.textContent = "Submission failed. Check that the Spring Boot server and MySQL are running.";
        formStatus.className = "status error";
        console.error(error);
    } finally {
        submitBtn.disabled = false;
    }
});
