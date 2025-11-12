const button = document.getElementById("buton");  
const nume = document.getElementById("nume");
const desc = document.getElementById("descriere");
const link = document.getElementById("link");
const poza = document.getElementById("poza");
const edu = document.getElementById("educatie");
const exp = document.getElementById("hobby");
const pagina = document.getElementById("pagina");

buton.addEventListener("click", function () 
{
	pagina.style.backgroundColor = "#0f1f0fff";
	pagina.style.fontFamily="'arial','helvetica','serif'";

	nume.textContent = "Ing. Lazar Gheorghe";    
	desc.textContent = "pcb designer";
	poza.src="/home/gogu/lab5/Ex2/images/img2.jpg";
	poza.style.opacity="1";
	poza.style.border="5px solid grey";
	poza.alt="poza 2";

	edu.innerHTML= "<h2>realizari</h2><p>absolvent etti</p>";
	exp.innerHTML= "<h2>experiente</h2><p>reparat yamaha dragstar xvs 250</p>";

});

const an = document.getElementById("an");

const anCurent = new Date().getFullYear();
const varsta = anCurent - parseInt(an.textContent);

an.onmouseover = function ()
{
	an.textContent= varsta + " ani";
}
an.onmouseout = function ()
{
	an.textContent = anCurent - varsta;
}
