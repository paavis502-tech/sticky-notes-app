const addBtn = document.getElementById("addNote");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes(){
localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes(){

notesContainer.innerHTML = "";

notes.forEach((note,index)=>{

const noteDiv = document.createElement("div");
noteDiv.classList.add("note");

noteDiv.innerHTML = `
<span class="delete">X</span>
<textarea>${note}</textarea>
`;

const textarea = noteDiv.querySelector("textarea");
const del = noteDiv.querySelector(".delete");

textarea.addEventListener("input", ()=>{
notes[index] = textarea.value;
saveNotes();
});

del.addEventListener("click", ()=>{
notes.splice(index,1);
saveNotes();
renderNotes();
});

notesContainer.appendChild(noteDiv);

});

}

addBtn.onclick = ()=>{
notes.push("");
saveNotes();
renderNotes();
};

renderNotes();