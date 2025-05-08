function toggleText(id, firstText, secondText) {
  const el = document.getElementById(id);
  el.textContent = el.textContent === firstText ? secondText : firstText;
}
