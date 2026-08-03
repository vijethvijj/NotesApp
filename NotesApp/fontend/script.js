// Change this URL if your backend folder is in a different location
const API_URL = "http://localhost/notes-app/backend/";

// Load notes when page opens
window.onload = function () {
    loadNotes();
};

// Load all notes
function loadNotes() {
    fetch(API_URL + "get_notes.php")
        .then(response => response.json())
        .then(data => {

            const container = document.getElementById("notesContainer");
            container.innerHTML = "";

            if (data.length === 0) {
                container.innerHTML = "<p>No notes available.</p>";
                return;
            }

            data.forEach(note => {

                container.innerHTML += `
                    <div class="note">
                        <h3>${note.title}</h3>
                        <p>${note.description}</p>

                        <div class="actions">
                            <button class="edit-btn"
                                onclick="editNote(${note.id}, '${escapeQuotes(note.title)}', '${escapeQuotes(note.description)}')">
                                Edit
                            </button>

                            <button class="delete-btn"
                                onclick="deleteNote(${note.id})">
                                Delete
                            </button>
                        </div>
                    </div>
                `;

            });

        })
        .catch(error => console.log(error));
}

// Save (Add or Update)
function saveNote() {

    const id = document.getElementById("noteId").value;
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();

    if (title === "" || description === "") {
        alert("Please enter title and description.");
        return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);

    let url = API_URL + "add_note.php";

    if (id !== "") {
        formData.append("id", id);
        url = API_URL + "update_note.php";
    }

    fetch(url, {
        method: "POST",
        body: formData
    })
        .then(response => response.text())
        .then(() => {

            clearForm();
            loadNotes();

        })
        .catch(error => console.log(error));

}

// Edit Note
function editNote(id, title, description) {

    document.getElementById("noteId").value = id;
    document.getElementById("title").value = title;
    document.getElementById("description").value = description;

    document.getElementById("saveBtn").innerText = "Update Note";
    document.getElementById("cancelBtn").style.display = "inline-block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Cancel Edit
function cancelEdit() {

    clearForm();

}

// Delete Note
function deleteNote(id) {

    if (!confirm("Are you sure you want to delete this note?")) {
        return;
    }

    const formData = new FormData();
    formData.append("id", id);

    fetch(API_URL + "delete_note.php", {
        method: "POST",
        body: formData
    })
        .then(response => response.text())
        .then(() => {

            loadNotes();

        })
        .catch(error => console.log(error));

}

// Clear Form
function clearForm() {

    document.getElementById("noteId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";

    document.getElementById("saveBtn").innerText = "Add Note";
    document.getElementById("cancelBtn").style.display = "none";

}

// Escape quotes to prevent JavaScript errors
function escapeQuotes(text) {

    return text
        .replace(/\\/g, "\\\\")
        .replace(/'/g, "\\'")
        .replace(/"/g, "&quot;")
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "");

}