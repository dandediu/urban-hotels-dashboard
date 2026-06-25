document.addEventListener("alpine:init", () => {
  Alpine.data("dashboardMetrics", () => ({
    now: Date.now(),
    isSheetOpen: false,
    currentView: "", // 'new-todo', 'new-note', 'edit-note', 'edit-todo'
    ...window.appState,
    // This holds the temporary data while the sheet is open
    defaultItem: {
      id: null,
      guestName: "",
      room: "",
      date: Date.now().toLocaleString("en-US"),
      time: Date.now(),
      department: "Reception",
      text: "",
      completed: false,
    },

    // Copy the blank state into your active state
    editingItem: {
      id: null,
      guestName: "",
      room: "",
      date: "",
      time: "",
      department: "",
      text: "",
      completed: false,
    },

    init() {
      console.log("appState", window.appState);
      this.onResetEditingItem(); // Start with a clean slate

      setInterval(() => {
        this.now = Date.now();
      }, 1000);
    },

    getFormattedToday() {
      return new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      });
    },

    getFormattedTime() {
      return new Date()
        .toLocaleTimeString("en-US", {
          hour: "2-digit", // Forces "02" instead of "2"
          minute: "2-digit", // Forces "14"
          hour12: true, // Enables 12-hour AM/PM format
        })
        .replace(/\s+/g, ""); // Removes any spaces so "02:14 PM" becomes "02:14PM"
    },

    onResetEditingItem() {
      this.editingItem = JSON.parse(JSON.stringify(this.defaultItem));
    },

    openEditSheet(type, item) {
      console.log("Before EDIT", this.editingItem);
      this.currentView = `edit-${type}`;
      // Create a shallow copy so changes don't leak out before saving
      this.editingItem = { ...item };
      this.isSheetOpen = true;
      console.log("After EDIT", this.editingItem);
    },

    openNewSheet(type) {
      console.log("Open Save", this.editingItem);
      this.defaultItem.date = this.getFormattedToday();
      this.defaultItem.time = this.getFormattedTime();
      this.onResetEditingItem(); // Instantly resets editingItem back to defaultItem values
      this.currentView = `new-${type}`; // Sets view to 'new-note' or 'new-todo'
      this.isSheetOpen = true;
    },

    // Method to handle saving both new entries and updates
    saveItem() {
      if (this.currentView.startsWith("edit-")) {
        // Identify array type ('trace' or 'todos')
        const listType = this.currentView.includes("note") ? "traces" : "todos";

        const index = this[listType].findIndex(
          (i) => i.id === this.editingItem.id,
        );

        if (index !== -1) {
          this[listType][index] = { ...this.editingItem };
        }
      } else {
        // Logic for adding new entries
        const listType = this.currentView.includes("note") ? "traces" : "todos";
        this.editingItem.id = Date.now(); // Simple unique ID placement
        // this[listType].push({ ...this.editingItem });
        this[listType].unshift({ ...this.editingItem });
      }
      this.isSheetOpen = false;
    },

    // Method to handle deleting an item
    deleteItem() {
      if (this.currentView.startsWith("edit-")) {
        const listType = this.currentView.includes("note") ? "traces" : "todos";

        if (listType === "traces") {
          this.deleteNote(this.editingItem);
        } else if (listType === "todos") {
          this.deleteTodo(this.editingItem);
        }
      }
      this.isSheetOpen = false;
    },

    deleteTodo(currentTodo) {
      this.todos = this.todos.filter((todo) => todo.id !== currentTodo.id);

      window.showToast(
        "The note was moved to the bin.",
        "Note Deleted",
        "info",
        "Undo",
        () => {
          this.todos = [currentNote, ...this.todos];
        },
      );
    },

    deleteNote(currentNote) {
      this.traces = this.traces.filter((item) => item.id !== currentNote.id);

      window.showToast(
        `Note about ${currentNote.guestName}`,
        "The note was moved to the bin.",
        "info",
        "Undo",
        () => {
          this.traces = [currentNote, ...this.traces];
        },
      );
    },
  }));
});
