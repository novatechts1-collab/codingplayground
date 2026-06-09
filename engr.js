export function analyse(userData) {
  return "Engineering Logic is running";const message = "Eligibile forn eng"
  const event = new CustomEvent("eligibility-updated-eng", {
    detail: {message: message}
  });
  window.dispatchEvent(event);
}