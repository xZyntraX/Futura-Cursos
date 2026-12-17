import { initializeNavigation } from "./components/navigation.js";
import { initializeToast } from "./components/toast.js";
import { initializeContactForm } from "./services/contact.js";
import { initializeHomePage } from "./pages/home.js";
import { setCurrentYear } from "./utils/dom.js";

function bootstrap() {
  initializeNavigation();
  initializeToast();
  initializeContactForm();
  setCurrentYear();
  initializeHomePage();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
} else {
  bootstrap();
}
