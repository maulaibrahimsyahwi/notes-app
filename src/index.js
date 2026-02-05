import "./styles/style.css";
import "./components/app-bar.js";
import "./components/loading-indicator.js";
import "./components/note-input.js";
import "./components/note-item.js";
import NotesApi from "./data/notes-api.js";

const renderNotes = async () => {
  const loading = document.querySelector("loading-indicator");
  const notesList = document.querySelector("#notesList");
  const archivedList = document.querySelector("#archivedList");

  try {
    loading.show();

    // Fetch data concurrently
    const [activeNotes, archivedNotes] = await Promise.all([
      NotesApi.getNotes(),
      NotesApi.getArchivedNotes(),
    ]);

    displayNotes(activeNotes, notesList);
    displayNotes(archivedNotes, archivedList);
  } catch (error) {
    console.error(error);
    alert(`Gagal mengambil data: ${error.message}`);
  } finally {
    loading.hide();
  }
};

const displayNotes = (notes, container) => {
  container.innerHTML = "";
  if (notes.length === 0) {
    container.innerHTML =
      '<p style="color:#888; text-align:center;">Tidak ada catatan.</p>';
    return;
  }

  notes.forEach((note) => {
    const noteElement = document.createElement("note-item");
    noteElement.note = note;
    container.appendChild(noteElement);
  });
};

document.addEventListener("DOMContentLoaded", renderNotes);
document.addEventListener("notes-changed", renderNotes);
