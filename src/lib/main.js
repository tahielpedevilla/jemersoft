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
