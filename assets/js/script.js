const dateCurrent = new Date()// Almacena la fecha actual
const dateBird= {
	day: 30,
	month:  12,
	year: 2005
}
let calcAge = (dateCurrent.getFullYear() - dateBird.year)-1;

if ( (dateCurrent.getMonth() + 1) == dateBird.month) {
	if (dateCurrent.getDate() >= dateBird.day) {
		calcAge = dateCurrent.getFullYear() - dateBird.year;
	}
}
else if ((dateCurrent.getMonth() + 1) > dateBird.month) {
	calcAge = dateCurrent.getFullYear() - dateBird.year;
}

age_current.innerHTML = calcAge// muestra la edad
exp.innerHTML = dateCurrent.getFullYear() - 2023// muestra los años de experiencia

if (window.innerWidth<550) {
	btn_menu.checked=false
}

// Asegúrate de que el DOM esté cargado antes de inicializar Splide
document.addEventListener('DOMContentLoaded',  () =>{
	const sliders = document.querySelectorAll('#sliderImgs')

	sliders.forEach( item => {
	    let splide = new Splide(item ,{
			type: 'loop',
			autoplay: true,
			arrows: false,
		}).mount();
		
	})
});