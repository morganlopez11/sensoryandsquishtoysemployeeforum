const notes = [
    "Your first note goes here.",
    "Add another small note like this one."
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
