// coding-standard: maintained
import "@tanstack/react-query";

declare module "@tanstack/react-query" {
  interface Register {
    mutationMeta: {
      /** `false`: no success notification; the component shows the answer itself. Errors still notify. */
      showNotification?: boolean;
    };
  }
}
