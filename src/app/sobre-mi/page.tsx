import About from "@/components/About";



export default function Home(){
    return(
        <main>
        
  <About
        descripcion="Hola mi nombre es José Luis González Rodríguez naci un 30 de noviembre del 2006 en Pachuca de Soto, Hidalgo.
        estudie la escuela primaria en Moises Saenz Garza y la secundaria en un plantel llamado secundaria general magatzi en Real del Monte
        ya en la prepa fue donde empezo mi interes por la programación esudie en el CBTIS 222 como tecnico en programacion desde ahi supe que 
        la programacion era lo mio desde que hice mi primer hola mundo supe que esto era a lo que me queria dedicar. 
        Actualmente estudio la carrera de Ingeniería en Tecnologías de la Información e Innovación Digital en la 
        Universidad Politécnica de Pachuca. Me considero una persona proactiva, responsable y con muchas ganas de aprender 
        a traves de esta estadia con la empresa Avryl, espero poder adquirir experiencia y conocimientos que me ayuden a crecer profesionalmente 
        el ambiito laboral."
        datos={[
          { icono: "📍", etiqueta: "Ciudad", valor: "Pachuca de Soto"},
          { icono: "🎓", etiqueta: "Carrera", valor: "Estudiante de Ingeniería en Tecnologías de la Información e Innovación Digital"},
          { icono: "💼", etiqueta: "Empresa", valor: "Avryl"},
        ]}
        intereses={[
          {icono: "💻", nombre: "Programacion"},
          {icono: "🎮", nombre: "Videojuegos"},
          {icono: "🎵", nombre: "Musica"},
          {icono:"⚽", nombre: "Futbol"},
        ]}
      />
      </main>
    )
}