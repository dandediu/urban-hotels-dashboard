window.showToast = function (
  description,
  title = "Notification",
  category = "info",
  actionLabel = null,
  actionCallback = null,
) {
  const config = {
    category: category,
    title: title,
    description: description,
    // cancel: {
    //     label: "Dismiss",
    // },
  };

  // If an action button (like Undo) is provided, wire it to the window scope
  if (actionLabel && actionCallback) {
    window.currentToastAction = actionCallback;
    config.action = {
      label: actionLabel,
      // When clicked, Basecoat calls this string command, which executes our closure
      onclick: "window.currentToastAction();",
    };
  }

  document.dispatchEvent(
    new CustomEvent("basecoat:toast", {
      detail: { config },
    }),
  );
};
