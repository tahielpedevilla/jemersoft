/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{html,js}"],
	theme: {
		extend: {
			fontFamily: {
				montserrat: ["Montserrat", "sans-serif"],
				rubik: ["Rubik", "sans-serif"],
				manrope: ["Manrope", "sans-serif"],
			},
			backgroundImage: {
				"degradado-js":
					"linear-gradient(111.96deg, #2D3A57 21.67%, #2A5873 38%, #26889F 60.93%, #2E8EA0 63.74%, #4BA2A2 75.36%, #5DAFA3 85.43%, #63B3A4 92.76%);",
				"hero-home": "url('/src/assets/hero-home.jpeg')",
			},
			gridTemplateColumns: {
				"novedades-grid": "repeat(auto-fill, minmax(15rem, 1fr))",
				"casos-grid": "repeat(auto-fill, minmax(20rem, 1fr))",
			},
			backgroundSize: {
				"card-hover": "105%",
			},
		},
	},
	plugins: [require("@tailwindcss/forms")],
}
