// elementos DOM

const projects = document.querySelector(".projects ")

console.log(projects)


// projetos 
const projetos = [
    { projeto: "Sistemas de consultas médicas", img: "sistemaDeConsultasMedicas.png", endereco: "https://sistema-consultas-medicas.streamlit.app/" },
    { projeto: "Sistema de controle de gastos", img: "sistemaDeControleDeGastos.png", endereco: "https://sistema-de-gastos.streamlit.app/" },
    { projeto: "Sistema de cursos", img: "sistemaDeCursos.png", endereco: "https://sistema-cursos.streamlit.app/" }
]


/*------------------------------------------------------*/
// função mostrarProjetos
/*-----------------------------------*/

function mostrarProjetos() {

    projetos.forEach((pro) => {

        // div que vai receber os projetos
        const divProjetos = document.createElement("div")

        // classes

        divProjetos.classList.add("border", "border-dark")

        // css

        divProjetos.style.borderRadius = "20px"
        divProjetos.style.padding = "20px"


        // manipulando a div
        divProjetos.innerHTML = `
        
        <img src="${pro.img}" class="img-fluid">

        <h5 class="text-dark text-center mt-3">${pro.projeto} </h5>

         <div class="text-center"> 
        <button class="btn btn-dark w-50 mt-2"> <a href="${pro.endereco}" class="text-light">See More</button

        </div>
        
        `

        projects.appendChild(divProjetos)



    })



}

mostrarProjetos()


// elementos DOM 

const navDados = document.querySelectorAll(".navbar-nav a")


function redirecionarNavegacao(atributo) {



    // escolher com base no atributo

    switch (atributo) {
        case "home":

            location.reload();



            break;


        case "about":

            window.scrollBy({
                top: 1184,
                behavior: "smooth"

            }

            )

            break

        case "portifolio":


            window.scrollBy({
                top: 649,
                behavior: "smooth"

            }

            )


            break

        case "contact":

            window.scrollBy({
                top: 1321,
                behavior: "smooth"
            })

            break

        default:

            ""


    }



}

redirecionarNavegacao()


navDados.forEach((link) => {
    const atributo = link.getAttribute("data-value")

    link.addEventListener("click", () => {

        redirecionarNavegacao(atributo)


    })
})


window.addEventListener("scroll", () => {
    console.log(window.scrollY)
})


/*------------------------------------------------*/

// redirecionar com base nos botoes
const viewMyWork = document.querySelector(".viewMyWork")
const aboutMe = document.querySelector(".aboutMe")


viewMyWork.addEventListener("click", () => {

    window.scrollBy({
        top: 649,
        behavior: "smooth"

    }

    )

})


aboutMe.addEventListener("click", () => {

    window.scrollBy({
        top: 1184,
        behavior: "smooth"

    }

    )

})