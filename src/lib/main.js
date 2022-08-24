/* When the user clicks on the button, toggle between hiding and showing the menu content */
function toggleMenu() {
	document.querySelector("#menu").classList.toggle("hidden")
}

function updateDropdownInputValue(anything) {
	document.querySelector("#reason").value = anything
}

function toggleDropdown() {
	document.querySelector(".dropdown-list").classList.toggle("hidden")
}

function toggleAcordion(id) {
	document.querySelector(`#item${id}`).classList.toggle("hidden")
	document.querySelector(`#arrowUp${id}`).classList.toggle("hidden")
	document.querySelector(`#arrowDown${id}`).classList.toggle("hidden")
}

function toggleTab(id) {
	console.log(id);
	document.querySelector('#tab1').classList.replace("bg-white", "bg-[#EEEEEE]")
	document.querySelector('#tab2').classList.replace("bg-white", "bg-[#EEEEEE]")
	document.querySelector('#tab3').classList.replace("bg-white", "bg-[#EEEEEE]")
	document.querySelector('#contentTab1').classList.add("hidden")
	document.querySelector('#contentTab2').classList.add("hidden")
	document.querySelector('#contentTab3').classList.add("hidden")
	document.querySelector(`#contentTab${id}`).classList.toggle("hidden")
	document.querySelector(`#tab${id}`).classList.toggle("bg-white")
}