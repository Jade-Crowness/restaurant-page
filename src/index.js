import { contentBundle } from "./content.js";
import { orderClicked } from "./menu.js";
import "./styles.css";

const content = document.querySelector("#content");
const order = document.querySelector(".order");

content.appendChild(contentBundle.contentLeft);
content.appendChild(contentBundle.contentImage);

order.addEventListener("click", orderClicked.resetContent);

