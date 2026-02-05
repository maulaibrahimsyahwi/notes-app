import NotesApi from "../data/notes-api.js";
import Swal from "sweetalert2";

class NoteItem extends HTMLElement {
  set note(data) {
    this._note = data;
    this.render();
  }

  render() {
    const { id, title, body, createdAt, archived } = this._note;
    const date = new Date(createdAt).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    this.innerHTML = `
      <div style="background: white; padding: 20px; border-radius: 12px; border-top: 5px solid #3d5a80; box-shadow: 0 2px 5px rgba(0,0,0,0.1); display: flex; flex-direction: column; height: 100%;">
        <h3 style="margin: 0 0 10px 0; color: #3d5a80;">${title}</h3>
        <small style="color: #888; margin-bottom: 10px; display:block;">${date}</small>
        <p style="flex-grow: 1; white-space: pre-wrap; margin-bottom: 20px;">${body}</p>
        <div style="display: flex; gap: 10px; margin-top: auto;">
          <button class="archive-btn" style="flex: 1; padding: 8px; border: none; border-radius: 6px; cursor: pointer; background: ${archived ? "#2a9d8f" : "#e9c46a"}; color: white;">
            ${archived ? "Aktifkan" : "Arsipkan"}
          </button>
          <button class="delete-btn" style="flex: 1; padding: 8px; border: none; border-radius: 6px; cursor: pointer; background: #e76f51; color: white;">
            Hapus
          </button>
        </div>
      </div>
    `;

    this.querySelector(".delete-btn").addEventListener("click", () =>
      this.handleDelete(id),
    );
    this.querySelector(".archive-btn").addEventListener("click", () =>
      this.handleArchive(id, archived),
    );
  }

  async handleDelete(id) {
    const result = await Swal.fire({
      title: "Hapus catatan?",
      text: "Data tidak bisa dikembalikan!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, hapus!",
    });

    if (result.isConfirmed) {
      const loading = document.querySelector("loading-indicator");
      try {
        loading.show();
        await NotesApi.removeNote(id);
        Swal.fire("Terhapus!", "Catatan telah dihapus.", "success");
        document.dispatchEvent(new Event("notes-changed"));
      } catch (error) {
        Swal.fire("Gagal", error.message, "error");
      } finally {
        loading.hide();
      }
    }
  }

  async handleArchive(id, isArchived) {
    const loading = document.querySelector("loading-indicator");
    try {
      loading.show();
      if (isArchived) {
        await NotesApi.unarchiveNote(id);
      } else {
        await NotesApi.archiveNote(id);
      }
      document.dispatchEvent(new Event("notes-changed"));
    } catch (error) {
      Swal.fire("Gagal", error.message, "error");
    } finally {
      loading.hide();
    }
  }
}

customElements.define("note-item", NoteItem);
