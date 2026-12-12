import { contentBundle } from "./content.js";
import { orderClicked } from "./menu.js";
import "./styles.css";

const content = document.querySelector("#content");
const order = document.querySelector(".order");
const header = document.querySelector("h1");

content.appendChild(contentBundle.contentLeft);
content.appendChild(contentBundle.contentImage);

order.addEventListener("click", orderClicked.resetContent);

header.addEventListener("click", function() {
    window.location.reload();
});

