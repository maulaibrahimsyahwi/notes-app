import NotesApi from "../data/notes-api.js";
import Swal from "sweetalert2";

class NoteInput extends HTMLElement {
  connectedCallback() {
    this.render();
    this.setupEventListener();
  }

  render() {
    this.innerHTML = `
      <form id="noteForm" style="display: flex; flex-direction: column; gap: 1rem;">
        <h3 style="margin:0; text-align:center;">Tambah Catatan Baru</h3>
        <input type="text" id="title" placeholder="Judul Catatan..." required 
               style="padding: 12px; border: 1px solid #ddd; border-radius: 8px;">
        <textarea id="body" placeholder="Isi catatan Anda..." rows="5" required 
                  style="padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-family: inherit;"></textarea>
        <button type="submit" 
                style="padding: 12px; background: #ee6c4d; color: white; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; transition: background 0.3s;">
          SIMPAN
        </button>
      </form>
    `;
  }

  setupEventListener() {
    const form = this.querySelector("#noteForm");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = this.querySelector("#title").value;
      const body = this.querySelector("#body").value;
      const loading = document.querySelector("loading-indicator");

      try {
        loading.show();
        await NotesApi.createNote({ title, body });
        Swal.fire({
          icon: "success",
          title: "Berhasil",
          text: "Catatan berhasil ditambahkan!",
          showConfirmButton: false,
          timer: 1500,
        });
        form.reset();
        document.dispatchEvent(new Event("notes-changed"));
      } catch (error) {
        Swal.fire("Gagal", error.message, "error");
      } finally {
        loading.hide();
      }
    });
  }
}

customElements.define("note-input", NoteInput);
