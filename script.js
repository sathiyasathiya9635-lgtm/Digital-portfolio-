// Small script to add interactivity

document.addEventListener("DOMContentLoaded", function () {

  const title = document.getElementById("title");

  // Animate name color

  setInterval(() => {

    title.style.color = title.style.color === "orange" ?  : "orange";

  }, 1000);

});