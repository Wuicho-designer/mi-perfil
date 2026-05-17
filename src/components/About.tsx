type AboutProps = {
    descripcion: string
    datos: {
        icono: string
        etiqueta: string
        valor: string
    }[]
    intereses:{
        icono: string
        nombre: string
    }[]
}


export default function About({descripcion, datos, intereses}: AboutProps){
    return(
        <section className=" items-center justify-center py-24 bg-1e2a3a-800 text-white text-center px-4" id="sobre-mi">
            <h2 className="text-4xl font-bold">Sobre mi</h2>
        <div className="flex flex-row gap-8 felx-1 py-20">
                <div><p>{descripcion}</p></div>
                <div className="flex flex-col gap-4 min-w-fit">
                {datos.map((dato, index) => (
                    <div key={index}>
                    <span>{dato.icono}</span>
                    <span>{dato.etiqueta}: {dato.valor}</span>
                    </div>
                ))}
                </div>

            </div>
            <div className="mt-12">
                <h3 className="text-2xl font-bold text-blue-400 mb-6">Mis intereses</h3>
                 <div className="flex flex-row flex-wrap gap-4 justify-center">
                    {intereses.map((interes, index) =>(
                        <div key={index} className="flex flex-col items-center bg-1e2a3a-700 rounded-xl p-4 w-28 rounded-lg hover:bg-1e2a3a-600 hover:scale-105 transition-all duration-300">
                            <span className="text-3xl mb-2">{interes.icono}</span>
                            <span className="text-sm text-white">{interes.nombre}</span>
                        </div>
                    ))}
                 </div>
            </div>
            

        </section>
    )
}