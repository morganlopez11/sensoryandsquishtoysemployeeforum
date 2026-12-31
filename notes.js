const notes = [
    "10% off sale ends January 1st! Free gifts continue until they are out of stock.",
    "Happy New Year!."
];

function showNotes() {
    const panel = document.getElementById("sticky-note");
    const list = document.getElementById("notes-list");

    if (notes.length === 0) {
        panel.hidden = true;
        return;
    }

    notes.forEach(note => {
        const item = document.createElement("li");
        item.textContent = note;
        list.appendChild(item);
    });
}

showNotes();
