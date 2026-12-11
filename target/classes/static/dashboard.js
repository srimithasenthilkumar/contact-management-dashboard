const contactsBody = document.getElementById("contactsBody");
const totalCount = document.getElementById("totalCount");
const loadStatus = document.getElementById("loadStatus");

document.getElementById("refreshBtn").addEventListener("click", loadContacts);

function addCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value ?? "";
    row.appendChild(cell);
}

async function loadContacts() {
    loadStatus.textContent = "Loading contacts...";
    contactsBody.replaceChildren();

    try {
        const response = await fetch("/contacts");
        if (!response.ok) throw new Error("Could not fetch contacts");

        const contacts = await response.json();
        totalCount.textContent = contacts.length;

        if (contacts.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 7;
            cell.className = "empty";
            cell.textContent = "No contacts have been submitted yet.";
            row.appendChild(cell);
            contactsBody.appendChild(row);
        } else {
            contacts.forEach(contact => {
                const row = document.createElement("tr");
                addCell(row, contact.id);
                addCell(row, contact.name);
                addCell(row, contact.email);
                addCell(row, contact.subject);
                addCell(row, contact.message);
                addCell(row, contact.submittedAt ? new Date(contact.submittedAt).toLocaleString() : "");

                const actionCell = document.createElement("td");
                const deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";
                deleteButton.className = "delete-btn";
                deleteButton.type = "button";
                deleteButton.addEventListener("click", () => deleteContact(contact.id));
                actionCell.appendChild(deleteButton);
                row.appendChild(actionCell);

                contactsBody.appendChild(row);
            });
        }
        loadStatus.textContent = "Showing " + contacts.length + " contact(s)";
    } catch (error) {
        loadStatus.textContent = "Unable to load data";
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 7;
        cell.className = "empty error";
        cell.textContent = "Could not connect to the API. Make sure the Spring Boot application is running.";
        row.appendChild(cell);
        contactsBody.appendChild(row);
        console.error(error);
    }
}

async function deleteContact(id) {
    if (!confirm("Delete contact #" + id + "?")) return;
    try {
        const response = await fetch("/contacts/" + id, { method: "DELETE" });
        if (!response.ok) throw new Error("Delete failed");
        loadContacts();
    } catch (error) {
        alert("Unable to delete this contact.");
        console.error(error);
    }
}

loadContacts();
