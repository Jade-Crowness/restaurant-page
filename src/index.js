import { contentBundle } from "./content.js";
import "./styles.css";
const content = document.querySelector("#content");

content.appendChild(contentBundle.contentLeft);
content.appendChild(contentBundle.contentImage);

