/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/components/Tteokbokki.jpg"
/*!***************************************!*\
  !*** ./src/components/Tteokbokki.jpg ***!
  \***************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"68d3c697b843807b9e9e.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/components/Tteokbokki.jpg?\n}");

/***/ },

/***/ "./src/components/dumplings.jpg"
/*!**************************************!*\
  !*** ./src/components/dumplings.jpg ***!
  \**************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"61e6cd9f7a17c8349cab.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/components/dumplings.jpg?\n}");

/***/ },

/***/ "./src/components/fried_chicken.jpg"
/*!******************************************!*\
  !*** ./src/components/fried_chicken.jpg ***!
  \******************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"20db3bff31424846040b.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/components/fried_chicken.jpg?\n}");

/***/ },

/***/ "./src/components/gimbap.jpg"
/*!***********************************!*\
  !*** ./src/components/gimbap.jpg ***!
  \***********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"977a568f5dcf72be1598.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/components/gimbap.jpg?\n}");

/***/ },

/***/ "./src/components/ramen.jpg"
/*!**********************************!*\
  !*** ./src/components/ramen.jpg ***!
  \**********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"4231bb218d913de8d923.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/components/ramen.jpg?\n}");

/***/ },

/***/ "./src/components/sushi.jpg"
/*!**********************************!*\
  !*** ./src/components/sushi.jpg ***!
  \**********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"5ff24de098a945b437e0.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/components/sushi.jpg?\n}");

/***/ },

/***/ "./src/food_heading.jpg"
/*!******************************!*\
  !*** ./src/food_heading.jpg ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"3e9a4c328df77583d0e7.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/food_heading.jpg?\n}");

/***/ },

/***/ "./src/content.js"
/*!************************!*\
  !*** ./src/content.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   contentBundle: () => (/* binding */ contentBundle)\n/* harmony export */ });\n/* harmony import */ var _food_heading_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./food_heading.jpg */ \"./src/food_heading.jpg\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n\n\n\nconst contentBundle = (() => {\n    const contentImage = document.createElement(\"img\");\n    const headline = document.createElement(\"h2\");\n    const contentText = document.createElement(\"p\");\n    const contentLeft = document.createElement(\"div\");\n    contentLeft.classList.add(\"contentLeft\");\n\n    const orderBtn = document.createElement(\"button\");\n    orderBtn.classList.add(\"order\");\n    orderBtn.addEventListener('click', _menu_js__WEBPACK_IMPORTED_MODULE_1__.orderClicked.resetContent);\n\n    contentImage.src = _food_heading_jpg__WEBPACK_IMPORTED_MODULE_0__;\n    headline.textContent = \"Food Created With Love\";\n    contentText.textContent = \"The ingredients used in the food is fresh and chemical free. The delivery of the food is done using high technological fast vehical so that it reaches you in warm temperature and you can enjoy it fresh out of the kitchen. Furthermore, The price is affordable so you can find a dish that suits for the occasion. What are you wating for? order with the button below!\";\n    orderBtn.textContent = \"Order Food\";\n\n    contentLeft.appendChild(headline);\n    contentLeft.appendChild(contentText);\n    contentLeft.appendChild(orderBtn);\n\n    return {contentImage, contentLeft};\n})();\n\n//# sourceURL=webpack://restaurant-page/./src/content.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _content_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./content.js */ \"./src/content.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n\n\n\n\nconst content = document.querySelector(\"#content\");\nconst order = document.querySelector(\".order\");\n\ncontent.appendChild(_content_js__WEBPACK_IMPORTED_MODULE_0__.contentBundle.contentLeft);\ncontent.appendChild(_content_js__WEBPACK_IMPORTED_MODULE_0__.contentBundle.contentImage);\n\norder.addEventListener(\"click\", _menu_js__WEBPACK_IMPORTED_MODULE_1__.orderClicked.resetContent);\n\n\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   orderClicked: () => (/* binding */ orderClicked)\n/* harmony export */ });\n/* harmony import */ var _components_sushi_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./components/sushi.jpg */ \"./src/components/sushi.jpg\");\n/* harmony import */ var _components_ramen_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/ramen.jpg */ \"./src/components/ramen.jpg\");\n/* harmony import */ var _components_dumplings_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/dumplings.jpg */ \"./src/components/dumplings.jpg\");\n/* harmony import */ var _components_fried_chicken_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/fried_chicken.jpg */ \"./src/components/fried_chicken.jpg\");\n/* harmony import */ var _components_gimbap_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/gimbap.jpg */ \"./src/components/gimbap.jpg\");\n/* harmony import */ var _components_Tteokbokki_jpg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/Tteokbokki.jpg */ \"./src/components/Tteokbokki.jpg\");\nconst content = document.querySelector(\"#content\");\n\n// Image Import\n\n\n\n\n\n\n\nconst orderClicked = (() => {\n    \n    function resetContent() {\n        content.textContent = \"\";\n        content.style.gridTemplateColumns = \"1fr 1fr 1fr\"\n        const foodMenu = [];\n        \n        class Food{\n            constructor(name, img, description, price){\n                this.name = name;\n                this.img = img;\n                this.price = price;\n                this.description = description\n            }\n        }\n\n        // Sushi\n        const sushiDesc = \"Created using fresh sea Salmon procured directly.\";\n        const sushiImg = _components_sushi_jpg__WEBPACK_IMPORTED_MODULE_0__;\n        const sushi = new Food(\"SUSHI\", sushiImg, sushiDesc, 20);\n        foodMenu.push(sushi);\n\n        // Ramen\n        const ramenDesc = \"Created using noodles made freshly on the store with fresh ingredients.\";\n        const ramenImg = _components_ramen_jpg__WEBPACK_IMPORTED_MODULE_1__;\n        const ramen = new Food(\"RAMEN\", ramenImg, ramenDesc, 15);\n        foodMenu.push(ramen);\n\n        // Dumplings\n        const dumplingsDesc = \"Created from fresh flour and meats.\";\n        const dumplingsImg = _components_dumplings_jpg__WEBPACK_IMPORTED_MODULE_2__;\n        const dumplings = new Food(\"DUMPLINGS\", dumplingsImg, dumplingsDesc, 20);\n        foodMenu.push(dumplings);\n\n        // Fried Chicken\n        const friedChickenDesc = \"Dish made from fresh meats directly imported from the farm.\";\n        const friedChickenImg = _components_fried_chicken_jpg__WEBPACK_IMPORTED_MODULE_3__;\n        const friedChicken = new Food(\"FRIED CHICKEN\", friedChickenImg, friedChickenDesc, 15);\n        foodMenu.push(friedChicken);\n\n        // Gimbap\n        const gimbapDesc = \"Created from fresh vegetables, fish, and kimchi.\";\n        const gimbapImg = _components_gimbap_jpg__WEBPACK_IMPORTED_MODULE_4__;\n        const gimbap = new Food(\"GIMBAP\", gimbapImg, gimbapDesc, 10);\n        foodMenu.push(gimbap);\n\n        // Tteokbokki\n        const tteokbokkiDesc = \"Made using fresh direct farm imported rice.\";\n        const tteokbokkiImg = _components_Tteokbokki_jpg__WEBPACK_IMPORTED_MODULE_5__;\n        const tteokbokki = new Food(\"TTEOKBOKKI\", tteokbokkiImg, tteokbokkiDesc, 25);\n        foodMenu.push(tteokbokki);\n\n        if(foodMenu.length > 0) {\n            for (let food of foodMenu) {\n                // Container to hold the food information\n                const foodContainer = document.createElement(\"div\");\n                foodContainer.classList.add(\"food\");\n                // Food information\n                const foodName = document.createElement(\"p\");\n                foodName.style.fontWeight = \"bold\";\n                foodName.style.justifySelf = \"center\";\n\n                const foodImg = document.createElement(\"img\");\n                const foodPrice = document.createElement(\"p\");\n                foodPrice.style.justifySelf = \"center\";\n\n                const foodDesc = document.createElement(\"p\");\n                foodDesc.style.justifySelf = \"center\";\n                foodDesc.style.fontStyle = \"italic\";\n                foodDesc.style.color = \"gray\";\n                foodDesc.style.maxWidth = \"50%\"\n                foodDesc.style.alignSelf = \"center\";\n\n                const foodOrderBtn = document.createElement(\"button\");\n                foodOrderBtn.style.justifySelf = \"center\";\n                // Adding information\n                foodImg.src = food.img;\n                foodName.textContent = food.name;\n                foodPrice.textContent = `Price : $${food.price}`;\n                foodDesc.textContent = food.description;\n                foodOrderBtn.textContent = \"Order\";\n                // Appending information to the container\n                foodContainer.appendChild(foodImg);\n                foodContainer.appendChild(foodName);\n                foodContainer.appendChild(foodDesc);\n                foodContainer.appendChild(foodPrice);\n                foodContainer.appendChild(foodOrderBtn);\n                // Appending to the content\n                content.appendChild(foodContainer);\n\n            }\n        }\n    }\n    return {resetContent};\n})();\n\n\n//# sourceURL=webpack://restaurant-page/./src/menu.js?\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/******/ /* webpack/runtime/publicPath */
/******/ (() => {
/******/ 	let scriptUrl;
/******/ 	if (typeof import.meta.url === "string") scriptUrl = import.meta.url
/******/ 	// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 	// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 	if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 	__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ })();
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
