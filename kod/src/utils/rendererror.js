const messages = {
  browser: 'Det ser ut som att du använder en föråldrad webbläsare. Prova att uppgradera din webbläsare för att visa kartan.'
};

/**
 * Renders a full-size error message in the map target, for errors that prevent the map from loading.
 * @param {string} type Type of error, used to look up a default message
 * @param {string|HTMLElement} el Target element or selector
 * @param {string} [message] Message to show instead of the default for the type
 */
export default function renderError(type, el, message) {
  const element = typeof el === 'string' ? document.querySelector(el) : el;
  if (!element) return;
  const elMessage = document.createElement('div');
  elMessage.className = 'o-no-map-message';
  elMessage.textContent = message || messages[type] || '';
  const container = document.createElement('div');
  container.className = 'o-no-map';
  container.appendChild(elMessage);
  element.appendChild(container);
}
