class AppBar extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = `
      <nav style="background: #293241; color: white; padding: 1.5rem; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,0.2);">
        <h1 style="margin: 0; font-weight: 700; text-transform: uppercase; letter-spacing: 2px;">Notes App</h1>
      </nav>
    `;
  }
}

customElements.define("app-bar", AppBar);
