import Image from "next/image";

type Proyecto = {
  nombre: string
  descripcion: string
  tecnologias: string[]
  imagenes: string[]
  imagenPequena?: boolean
}

type ProyectosProps = {
  proyectos: Proyecto[]
}

export default function Proyectos({ proyectos }: ProyectosProps) {
  return (
    <section id="Proyectos" className="items-center justify-center py-16 bg-1e2a3a-900 text-white text-center px-4">
      <h2 className="text-4xl">Mis proyectos</h2>
      <div className="grid grid-cols-2 gap-6 py-16">
        {proyectos.map((proyecto, index) => (
          <div key={index} className="bg-gray-700 rounded-lg p-7 hover:scale-105 transition-all duration-300 cursor-pointer">
            <h3 className="text-xl font-bold">{proyecto.nombre}</h3>
            <p className="py-4">{proyecto.descripcion}</p>
            <div>
              {proyecto.tecnologias.map((tech, i) => (
                <span key={i} className="bg-blue-600 text-white px-2 py-1 rounded-full text-sm mr-2">{tech}</span>
              ))}
            </div>                      
            <div className="flex flex-row gap-2 mt-4 justify-center">
              {proyecto.imagenes.map((img, i) => (
                <Image
                  key={i}
                  src={img}
                  alt={proyecto.nombre}
                  width={proyecto.imagenPequena ? 180 : 500}
                  height={proyecto.imagenPequena ? 320 : 200}
                  className="rounded-lg object-cover"
                />
              ))}
            </div>
          </div>        
        ))}
      </div>            
    </section>
  )
}