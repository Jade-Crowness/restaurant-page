import foodHeading from "./food_heading.jpg";
import { orderClicked } from "./menu.js";

export const contentBundle = (() => {
    const contentImage = document.createElement("img");
    const headline = document.createElement("h2");
    const contentText = document.createElement("p");
    const contentLeft = document.createElement("div");
    contentLeft.classList.add("contentLeft");

    const orderBtn = document.createElement("button");
    orderBtn.classList.add("order");
    orderBtn.addEventListener('click', orderClicked.resetContent);

    contentImage.src = foodHeading;
    headline.textContent = "Food Created With Love";
    contentText.textContent = "The ingredients used in the food is fresh and chemical free. The delivery of the food is done using high technological fast vehical so that it reaches you in warm temperature and you can enjoy it fresh out of the kitchen. Furthermore, The price is affordable so you can find a dish that suits for the occasion. What are you wating for? order with the button below!";
    orderBtn.textContent = "Order Food";

    contentLeft.appendChild(headline);
    contentLeft.appendChild(contentText);
    contentLeft.appendChild(orderBtn);

    return {contentImage, contentLeft};
})();