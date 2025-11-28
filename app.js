let notes = JSON.parse(localStorage.getItem("notes")) || [];

function addNote() {
    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;

    if (title === "" || content === "") {
        alert("Please enter title and content!");
        return;
    }

    notes.push({ title, content });
    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";

    displayNotes();
}

function displayNotes() {
    let container = document.getElementById("notes-container");
    container.innerHTML = "";

    notes.forEach((note, index) => {
        container.innerHTML += `
        <div class="note">
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button onclick="deleteNote(${index})">Delete</button>
        </div>`;
    });
}

function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}

function searchNotes() {
    let query = document.getElementById("search").value.toLowerCase();
    let filtered = notes.filter(n => 
        n.title.toLowerCase().includes(query) ||
        n.content.toLowerCase().includes(query)
    );

    let container = document.getElementById("notes-container");
    container.innerHTML = "";

    filtered.forEach((note, index) => {
        container.innerHTML += `
        <div class="note">
            <h3>${note.title}</h3>
            <p>${note.content}</p>
        </div>`;
    });
}

displayNotes();
