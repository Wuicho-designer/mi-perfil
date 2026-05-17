type Skill ={
    nombre: string
    color: string
}
type SkillsProps = {
    habilidades: Skill[]
}

export default function Skills({habilidades}: SkillsProps){
        return(
            <section className=" items-center justify-center py-5 bg-1e2a3a-800 text-white text-center px-4">
                <h2 className="text-lg font-bold">Mis habilidades</h2>
                <div className="flex flex-row flex-wrap gap-4 justify-center py-10 max-w-5xl mx-auto"> 
                {habilidades.map((habilidad, index) => (
               <div 
               key={index}
               className="px-4 py-2 rounded-full text-white font-semibold hover:scale-110 transition-transform duration-200"
               style={{backgroundColor: habilidad.color}}
               >
                {habilidad.nombre}
               </div>
                ))}
                </div>




            </section>
        )

}