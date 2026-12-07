const content = document.querySelector("#content");

export const orderClicked = (() => {
    
    function resetContent() {
        content.textContent = "";
    }
    return {resetContent};
})();
