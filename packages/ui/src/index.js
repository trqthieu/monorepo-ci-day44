/**
 * Shared UI components library
 */

class Button {
  constructor(text, onClick) {
    this.text = text;
    this.onClick = onClick;
  }

  render() {
    return `<button onclick="${this.onClick}">${this.text}</button>`;
  }
}

class Card {
  constructor(title, content) {
    this.title = title;
    this.content = content;
  }

  render() {
    return `
      <div class="card">
        <h3>${this.title}</h3>
        <p>${this.content}</p>
      </div>
    `;
  }
}

module.exports = {
  Button,
  Card
};
