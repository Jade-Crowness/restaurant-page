const content = document.querySelector("#content");

// Image Import
import sushiFood from "./components/sushi.jpg";
import ramenFood from "./components/ramen.jpg";
import dumplingsFood from "./components/dumplings.jpg";
import friedChickenFood from "./components/fried_chicken.jpg";
import gimbapFood from "./components/gimbap.jpg";
import tteokbokkiFood from "./components/Tteokbokki.jpg";

export const orderClicked = (() => {
    
    function resetContent() {
        content.textContent = "";
        content.style.gridTemplateColumns = "1fr 1fr 1fr"
        const foodMenu = [];
        
        class Food{
            constructor(name, img, description, price){
                this.name = name;
                this.img = img;
                this.price = price;
                this.description = description
            }
        }

        // Sushi
        const sushiDesc = "Created using fresh sea Salmon procured directly.";
        const sushiImg = sushiFood;
        const sushi = new Food("SUSHI", sushiImg, sushiDesc, 20);
        foodMenu.push(sushi);

        // Ramen
        const ramenDesc = "Created using noodles made freshly on the store with fresh ingredients.";
        const ramenImg = ramenFood;
        const ramen = new Food("RAMEN", ramenImg, ramenDesc, 15);
        foodMenu.push(ramen);

        // Dumplings
        const dumplingsDesc = "Created from fresh flour and meats.";
        const dumplingsImg = dumplingsFood;
        const dumplings = new Food("DUMPLINGS", dumplingsImg, dumplingsDesc, 20);
        foodMenu.push(dumplings);

        // Fried Chicken
        const friedChickenDesc = "Dish made from fresh meats directly imported from the farm.";
        const friedChickenImg = friedChickenFood;
        const friedChicken = new Food("FRIED CHICKEN", friedChickenImg, friedChickenDesc, 15);
        foodMenu.push(friedChicken);

        // Gimbap
        const gimbapDesc = "Created from fresh vegetables, fish, and kimchi.";
        const gimbapImg = gimbapFood;
        const gimbap = new Food("GIMBAP", gimbapImg, gimbapDesc, 10);
        foodMenu.push(gimbap);

        // Tteokbokki
        const tteokbokkiDesc = "Made using fresh direct farm imported rice.";
        const tteokbokkiImg = tteokbokkiFood;
        const tteokbokki = new Food("TTEOKBOKKI", tteokbokkiImg, tteokbokkiDesc, 25);
        foodMenu.push(tteokbokki);

        if(foodMenu.length > 0) {
            for (let food of foodMenu) {
                // Container to hold the food information
                const foodContainer = document.createElement("div");
                foodContainer.classList.add("food");
                // Food information
                const foodName = document.createElement("p");
                foodName.style.fontWeight = "bold";
                foodName.style.justifySelf = "center";

                const foodImg = document.createElement("img");
                const foodPrice = document.createElement("p");
                foodPrice.style.justifySelf = "center";

                const foodDesc = document.createElement("p");
                foodDesc.style.justifySelf = "center";
                foodDesc.style.fontStyle = "italic";
                foodDesc.style.color = "gray";
                foodDesc.style.maxWidth = "50%"
                foodDesc.style.alignSelf = "center";

                const foodOrderBtn = document.createElement("button");
                foodOrderBtn.style.justifySelf = "center";
                // Adding information
                foodImg.src = food.img;
                foodName.textContent = food.name;
                foodPrice.textContent = `Price : $${food.price}`;
                foodDesc.textContent = food.description;
                foodOrderBtn.textContent = "Order";
                // Appending information to the container
                foodContainer.appendChild(foodImg);
                foodContainer.appendChild(foodName);
                foodContainer.appendChild(foodDesc);
                foodContainer.appendChild(foodPrice);
                foodContainer.appendChild(foodOrderBtn);
                // Appending to the content
                content.appendChild(foodContainer);

            }
        }
    }
    return {resetContent};
})();
