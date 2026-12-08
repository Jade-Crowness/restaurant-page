const content = document.querySelector("#content");
import sushiFood from "./components/sushi.jpg";

export const orderClicked = (() => {
    
    function resetContent() {
        content.textContent = "";
        content.style.gridTemplateColumns = "1fr 1fr 1fr"
        const foodArray = [];
        
        class Food{
            constructor(name, img, description, price){
                this.name = name;
                this.img = img;
                this.price = price;
                this.description = description
            }
        }

        // Sushi
        const sushiDesc = "Created from fresh salmon";
        const sushiImg = sushiFood;
        const sushi = new Food("Sushi", sushiFood, sushiDesc, 20);
        foodArray.push(sushi);

        if(foodArray.length > 0) {
            for (let food of foodArray) {
                // Container to hold the food information
                const foodContainer = document.createElement("div");
                foodContainer.classList.add("food");
                // Food information
                const foodName = document.createElement("p");
                const foodImg = document.createElement("img");
                const foodPrice = document.createElement("p");
                const foodDesc = document.createElement("p");
                const foodOrderBtn = document.createElement("button");
                // Adding information
                foodImg.src = food.img;
                foodName.textContent = food.name;
                foodPrice.textContent = `Price : $${food.price}`;
                foodDesc.textContent = food.description;
                foodOrderBtn.textContent = "Order";
                // Appending information to the container
                foodContainer.appendChild(foodImg);
                foodContainer.appendChild(foodName);
                foodContainer.appendChild(foodPrice);
                foodContainer.appendChild(foodDesc);
                foodContainer.appendChild(foodOrderBtn);
                // Appending to the content
                content.appendChild(foodContainer);

            }
        }

        // const meow = document.createElement('div');
        // meow.classList.add("food");
        // content.appendChild(meow);

        // const nyaa = document.createElement('div');
        // nyaa.classList.add("food");
        // content.appendChild(nyaa);

        // const hmph = document.createElement('div');
        // hmph.classList.add("food");
        // content.appendChild(hmph);

        // const watashi = document.createElement('div');
        // watashi.classList.add("food");
        // content.appendChild(watashi);
    }
    return {resetContent};
})();
