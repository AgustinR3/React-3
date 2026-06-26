class Tarea{
    constructor(id, titulo, completada){
    this.id = id;
    this.titulo = titulo;
    this.completada = completada;
    }

    toggleEstado(){
        this.completada = !this.completada;
    }
}

class GestorTareas{
    constructor(){
        this.tareas = [];
        this.nextId = 1;
    }

    agregarTarea(titulo){
        //por defecto que todas empiecen por incompletas
        const nuevaTarea = new Tarea(this.nextId, titulo, false);
        this.tareas.push(nuevaTarea);
        this.nextId++;
    }

    listarTareas(){
        this.tareas.forEach(element => {
            document.write(element.titulo);
        });
    }

    buscarPorTitulo(titulo){
        return this.tareas.find(tarea => tarea.titulo ===titulo)
    }

    listarCompletadas(){
        return this.tareas.filter(tarea => tarea.completada === true);
    }


    
}

function cargarTareas() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const tareas = [
                new Tarea(1, "desayunar", false),
                new Tarea(2, "almorzar", true),
                new Tarea(3, "cenar", false)
            ];

            resolve(tareas);

        }, 2000);

    });
}

//cargarTareas();//en esta linea ejecutaria la funcion pero tarda 2 segundos en mostrarme la informacion


async function main() {

    const gestor = new GestorTareas();

    const tareas = await cargarTareas();

    //se guardan en el gestor
    tareas.forEach(tarea => gestor.tareas.push(tarea));
    console.log("Tareas cargadas correctamente");

    gestor.listarTareas();

    gestor.agregarTarea("merendar");

    gestor.listarTareas();

    const completadas = gestor.listarCompletadas();

    //Listas Completadas
    console.log(completadas);
}

main();

