const helloButton = document.getElementById("hello-btn");
const helloMessage = document.getElementById("hello-message");

helloButton.addEventListener("click", () => {
  helloMessage.textContent = "Hello there! Thanks for stopping by 😊";
});
