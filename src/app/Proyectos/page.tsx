import Proyectos from "@/components/Projects";


export default function ProyectosPage(){
    return(
        <main>  
            <Proyectos
            proyectos={[
                {nombre: "Comercializadora MAAZH", descripcion: "Desarrolle una aplicacion web para una comercializadora para la gestion de inventario y cotizaciones automaticas y calculo de precios", tecnologias:["HTML", "CSS", "JavaScript"],imagenes:["/maazh.jpg"]},
                {nombre: "FORZA", descripcion: "Aplicación para la gestion de mensualidades y recomendacion de rutinas personalizadas con IA", tecnologias:["KOTLIN", "API de Gemini"],imagenes:["/HE.png","/screen.png"], imagenPequena: true},
            ]}
            />
        </main>
    )
}