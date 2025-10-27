
let tema = "EMPIEZA"

// AGREGAR RESPUESTA
const agregar = (respuesta, rol) => {
    let alineado
    if (rol == "EXPERTO MEDICINA TRADICIONAL") {
        alineado = "start"
        fondo = "morado"
    } else {
        alineado = "end"
        fondo = "azul"
    }

    // RESPUESTA IA
    document.getElementById("respuesta").insertAdjacentHTML("beforeend",
        `<div class="row justify-content-${alineado} mx-1 my-5">
                            <div class="card col-md-8 p-0 ${fondo}">
                                <div class="card-header text-${alineado}">
                                    ${rol}
                                </div>
                                <div class="card-body">
                                    <figure>
                                        <blockquote class="blockquote">
                                            <p>${respuesta}</p>
                                        </blockquote>
                                    </figure>
                                </div>
                            </div>
                        </div>`
    )
}

// IA 1
const ia1 = async () => {
    const response = await fetch("/api1", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ tema: tema })
    })

    const data = await response.json()
    let respuesta = data.respuesta
    console.log("HISTORIAL A", data.historial);
    agregar(respuesta, "EXPERTO MEDICINA TRADICIONAL")
    agregarbasedatos("EXPERTO MEDICINA TRADICIONAL", respuesta)
    tema = respuesta
}

// IA 2
const ia2 = async () => {
    const response = await fetch("/api2", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ tema: tema })
    })
    const data = await response.json()
    let respuesta = data.respuesta
    console.log("HISTORIAL 2", data.historial);
    agregar(respuesta, "EXPERTO MEDICINA ALTERNATIVA")
    agregarbasedatos("EXPERTO MEDICINA ALTERNATIVA", respuesta)
    tema = respuesta

}

// ALERTA DE BORRADO
const borrar = async () => {
    const reponse = await fetch("/eliminar", {
        method: 'DELETE',
    })
    const data = await reponse.json()

    document.getElementById("alert").insertAdjacentHTML("beforeend",
        `<div class="alert alert-success" role="alert">
                ${data.msg}
                    </div>` )
    document.getElementById('respuesta').textContent = " ";
    setTimeout(() => {
        document.getElementById("alert").style.display = "none"
    }, 2000);
}

// EXPORTAR PDF
const ExportarPdf = async () => {
    const response = await fetch("/traerinfo", {
        method: 'GET',
    })
    const data = await response.json()
    console.log(data);
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFont("Helvetica bold")
    doc.setFontSize(16)

    let y = 10;
    data.forEach(entry => {
        const texto = ` ${entry.rol}:\n${entry.texto} `;
        const lineas = doc.splitTextToSize(texto, 180);

        if (y + (lineas.length * 10) > 300) {
            doc.addPage();
            y = 10;
        }

        doc.text(lineas, 10, y);
        y += lineas.length * 8;
    });

    doc.save("historial.pdf");


}

// AGRAGAR A LA BASE DE DATOS
const agregarbasedatos = async (rol, respuesta) => {
    const response = await fetch('/agregarbase', {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ rol: rol, texto: respuesta })
    })
    const data = await response.json()
    console.log(data);
}


// MOSTRAR INFO AL CARGAR
const traerInfo = async () => {
    const response = await fetch("/traerinfo", {
        method: "GET"
    })
    const data = await response.json()
    if (data != "") {
        document.getElementById("cont-historial").style.display = "flex"
        setTimeout(() => {
            data.forEach(registro => { agregar(registro.texto, registro.rol) })
            document.getElementById("cont-historial").style.display = "none"
        }, 3000)
    }
}



// BOTONES
let btn1 = document.getElementById("btn1").addEventListener("click", () => {
    ia1()
    document.getElementById("btn1").disabled = true
    document.getElementById("btn2").disabled = false
})

document.getElementById("btn2").addEventListener("click", () => {
    ia2()
    document.getElementById("btn1").disabled = false
    document.getElementById("btn2").disabled = true
})

document.getElementById("btn-borrar").addEventListener("click", () => {
    borrar()
})

document.getElementById("btn-pdf").addEventListener("click", () => {
    ExportarPdf()
})

document.addEventListener("DOMContentLoaded", () => {
    traerInfo()
})

