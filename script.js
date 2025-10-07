let menuVisible = false;
//Función que oculta o muestra el menu
function mostrarOcultarMenu(){
    if(menuVisible){
        document.getElementById("nav").classList="";
        menuVisible= false;
    }else{
        document.getElementById("nav").classList="responsive";
        menuVisible= true;
    }
}
function seleccionar(){
    //oculto el menu una vez que selecciono una opcion
    document.getElementById("nav").classList="";
    menuVisible= false; 
}
//Funcion que aplica las animaciones de las habilidades
function efectoHabilidades(){
    var skills = document.getElementById("skills");
    var distancia_skills = window.innerHeight - skills.getBoundingClientRect().top;
    if(distancia_skills >=300 ){
        let habilidades = document.getElementsByClassName("progreso");
        habilidades[0].classList.add("javascript");
        habilidades[1].classList.add("htmlcss");
        habilidades[2].classList.add("photoshop");
        habilidades[2].classList.add("wordpress");
        habilidades[2].classList.add("drupal");
        habilidades[2].classList.add("comunicacion");
        habilidades[2].classList.add("trabajo");
        habilidades[2].classList.add("creatividad");
        habilidades[2].classList.add("dedicacion");
        habilidades[2].classList.add("proyect");


    }
}
function dsecargarArchivo(url, nombreArchivo){
    var enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombreArchivo;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
}



window.onscroll = function(){
    efectoHabilidades();
}