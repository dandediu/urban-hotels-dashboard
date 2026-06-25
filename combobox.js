document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "k") {
    e.preventDefault();
    const dialog = document.getElementById("demo-command-dialog");
    if (dialog.open) {
      dialog.close();
    } else {
      dialog.showModal();
      dialog.querySelector("header input")?.focus();
    }
  }
});
