import foodHeading from "./food_heading.png";
import { orderClicked } from "./menu.js";

export const contentBundle = (() => {
    const contentImage = document.createElement("img");
    const headline = document.createElement("h2");
    headline.style.fontSize = "2rem";
    const contentText = document.createElement("p");
    const contentLeft = document.createElement("div");
    contentLeft.classList.add("contentLeft");

    const orderBtn = document.createElement("button");
    orderBtn.classList.add("order");
    orderBtn.addEventListener('click', orderClicked.resetContent);

    contentImage.src = foodHeading;
    headline.textContent = "FOOD CREATED WITH LOVE";
    contentText.textContent = "Food made with FRESH and CHEMICAL FREE ingredients. Not only is it AFFORDABLE but it will also reach you FAST and WARM. Why don't you try it for yourself by clicking the button below?";
    contentText.style.fontSize = "1rem";
    orderBtn.textContent = "Order Food";

    contentLeft.appendChild(headline);
    contentLeft.appendChild(contentText);
    contentLeft.appendChild(orderBtn);

    return {contentImage, contentLeft};
})();