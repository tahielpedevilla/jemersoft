// When the user clicks on the button, toggle between hiding and showing the menu content
function toggleMenu() {
	document.querySelector("#menu").classList.toggle("hidden")
}

function updateDropdownInputValue(value) {
	document.querySelector("#reason").value = value
}

function updateDropdownInputValueNovedades(value) {
	document.querySelector("#category").value = value
	document.getElementById("myDropdown").classList.toggle("hidden")
	document.getElementById("myDropdown").classList.toggle("block")
}

function toggleDropdownNovedades(el, btn) {
	document.getElementById(el).classList.toggle("hidden")
	document.getElementById(el).classList.toggle("block")
	document.querySelector(btn).classList.toggle("dropdown-novedades-active")
}

function toggleDropdownContacto(el, btn) {
	document.getElementById(el).classList.toggle("hidden")
	document.getElementById(el).classList.toggle("block")
	document.querySelector(btn).classList.toggle("dropdown-contact-active")
}

function toggleAcordion(id) {
	document.querySelector(`#item${id}`).classList.toggle("hidden")
	document.querySelector(`#arrowUp${id}`).classList.toggle("hidden")
	document.querySelector(`#arrowDown${id}`).classList.toggle("hidden")
}

function toggleTab(id) {
	document.querySelector("#tab1").classList.replace("bg-white", "bg-[#EEEEEE]")
	document.querySelector("#tab2").classList.replace("bg-white", "bg-[#EEEEEE]")
	document.querySelector("#tab3").classList.replace("bg-white", "bg-[#EEEEEE]")
	document.querySelector("#contentTab1").classList.add("hidden")
	document.querySelector("#contentTab2").classList.add("hidden")
	document.querySelector("#contentTab3").classList.add("hidden")
	document.querySelector(`#contentTab${id}`).classList.toggle("hidden")
	document.querySelector(`#tab${id}`).classList.toggle("bg-white")
}

// Change navbar color when scroll
const header = document.getElementById("header")
const scrollUp = "scroll-up"
const scrollDown = "scroll-down"
let lastScroll = 0

window.addEventListener("scroll", () => {
	const currentScroll = window.pageYOffset
	if (currentScroll <= 60) {
		document.body.classList.remove(scrollUp)
		return
	}

	if (currentScroll > lastScroll && !document.body.classList.contains(scrollDown)) {
		// down
		document.body.classList.remove(scrollUp)
		document.body.classList.add(scrollDown)
	} else if (currentScroll < lastScroll && document.body.classList.contains(scrollDown)) {
		// up
		document.body.classList.remove(scrollDown)
		document.body.classList.add(scrollUp)
	}
	lastScroll = currentScroll
})

window.onload = function () {
	document.getElementById("heroHomeGradient").classList.remove("-translate-x-full")
	document.getElementById("heroHomeGradient").classList.add("translate-x-0")
}
