import Hero from "@/components/Hero";
import Skills from "@/components/Skills";



export default function Home(){
  return(
    <main>
      <Hero 
        nombre="JOSÉ LUIS GONZÁLEZ RODRÍGUEZ"
        titulo="ESTUDIANTE DE INGENIERIA EN TECNOLOGIAS DE LA INFORMACION E INNOVACION DIGITAL"
        descripcion="Soy un estudiante de la UPP que esta en proceso de hacer su estadia."
      />
      <Skills 
        habilidades={[
          {nombre: "Buena comunicación", color:"#99C79B"},
          {nombre: "Resolución de problemas", color:"#C799C2"},
          {nombre: "Trabajo en equipo", color:"#251CA6"},
          {nombre: "Nivel de inglés B2", color:"#A61C42"},
          {nombre: "HTML", color:"#C4EFF2"},
          {nombre: "CSS", color:"#93BCBF"},
          {nombre: "JavaScript", color:"#BD8611"},
          {nombre: "Base de datos", color:"#BDBD0D"},
          {nombre: "Multiplataforma", color:"#BD4E0D"},

        ]} 
        />  
    </main>
  )
}