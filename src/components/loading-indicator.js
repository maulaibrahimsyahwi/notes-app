class LoadingIndicator extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .overlay {
          display: none;
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(0, 0, 0, 0.5);
          z-index: 9999;
          justify-content: center;
          align-items: center;
        }
        .spinner {
          width: 50px; height: 50px;
          border: 5px solid #fff;
          border-top: 5px solid #ee6c4d;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      </style>
      <div class="overlay" id="loadingOverlay">
        <div class="spinner"></div>
      </div>
    `;
  }

  show() {
    const overlay = this.shadowRoot.getElementById("loadingOverlay");
    if (overlay) overlay.style.display = "flex";
  }

  hide() {
    const overlay = this.shadowRoot.getElementById("loadingOverlay");
    if (overlay) overlay.style.display = "none";
  }
}

customElements.define("loading-indicator", LoadingIndicator);
