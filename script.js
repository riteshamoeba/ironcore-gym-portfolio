const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");
const year = document.querySelector("#year");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent =
    "Thank you! This demo form is ready to be connected to a backend.";
  contactForm.reset();
});

year.textContent = new Date().getFullYear();

window.$crisp = window.$crisp || [];
window.CRISP_WEBSITE_ID = "0500d0b6-818a-44f8-83ce-35c02fe56e0d";

(function () {
  const script = document.createElement("script");
  script.src = "https://client.crisp.chat/l.js";
  script.async = true;
  document.head.appendChild(script);
})();

// Shared user identity for the Olvy announcement widget and Messenger.
const olvyWorkspaceAlias = "ritesholvytestworkspace";
const olvyUser = {
  name: "Satej Dhakane",
  email: "satej@amoeboids.com",
  identifier: "202-422-0147",
  language: "en",
  company: "Amoeboids Technologies",
  designation: "Software Engineer",
  signup_date: "02-12-2026",
};

//Crisp user identity configuration.
window.$crisp.push(["set", "user:nickname", [olvyUser.name]]);
window.$crisp.push(["set", "user:email", [olvyUser.email]]);
window.$crisp.push(["set", "user:company", [olvyUser.company]]);
window.$crisp.push([
  "set",
  "session:data",
  [[
    ["identifier", olvyUser.identifier],
    ["language", olvyUser.language],
    ["designation", olvyUser.designation],
    ["signup_date", olvyUser.signup_date],
  ]],
]);

//Olvy messenger configuration. The messengerId is generated in the Olvy dashboard for each Messenger integration.
const messengerId = "ba75dd3f-0630-43ff-ac87-bc0d7685b688";

// Configure both integrations before their SDK scripts load.
window.OlvyConfig = {
  workspaceAlias: olvyWorkspaceAlias,
  onReady: function () {
    if (window.OlvyUtils && typeof window.OlvyUtils.setUser === "function") {
      window.OlvyUtils.setUser(olvyWorkspaceAlias, olvyUser);
    } else {
      console.error("Olvy is ready, but setUser is unavailable.");
    }
  },
};

window.OlvyMessengerConfig = {
  workspaceAlias: olvyWorkspaceAlias,
  messengerId: messengerId,
  user: olvyUser,
};

function loadOlvyScript(src, integrationName) {
  const script = document.createElement("script");
  script.src = src;
  script.async = false;
  script.onerror = function () {
    console.error("Failed to load the Olvy " + integrationName + " script.");
  };
  document.head.appendChild(script);
}

// Keep widget and Messenger SDKs in the same order as their configurations.
loadOlvyScript("https://staging.olvy.co/scriptV3.js", "widget");
loadOlvyScript("https://staging.olvy.co/messenger.js", "Messenger");

// Embedded announcements mount into #olvy-inline-widget as configured in Olvy.
(function () {
  const surveyButton = document.getElementById("olvy-share-feedback");
  const changelogButton = document.querySelector("olvy-whats-new");
  const widgets = [
    { button: surveyButton, id: "cool_hugle_QdDqo" },
    { button: changelogButton, id: "busy_sanderson_OVIog" },
  ];

  function showWidget(widgetId) {
    if (window.OlvyUtils && typeof window.OlvyUtils.showWidget === "function") {
      window.OlvyUtils.showWidget(olvyWorkspaceAlias, widgetId);
    } else {
      console.error(
        "Olvy is not ready. Check scriptV3.js loading and network errors."
      );
    }
  }

  widgets.forEach(function (widget) {
    widget.button.addEventListener("click", function () {
      showWidget(widget.id);
    });
  });
})();