import Image from "next/image";
type HeroProps= {
    nombre: string
    titulo: string
    descripcion: string
}

export default function Hero({nombre, titulo, descripcion}: HeroProps){
    return(
        <section className="flex flex-row items-center justify-center gap-16 py-24 bg-1e2a3a-800 text-white text-center px-4">
        <div className="flex flex-col gap-4 max-w-lg items-center">
        <h1 className="text-4xl font-bold mb-2">{nombre}</h1>
        <h2 className="text-3xl font-bold text-white-400 mb-4">{titulo}</h2>
        <p className=" text-lg max-w-md text-white-300">{descripcion}</p>
        <a href="/JOSÉ LUIS GONZÁLEZ RODRÍGUEZ CV.pdf"
        className="bg-blue-500 hover:bg-blue-600 text-black font-bold py-3 px-6 rounded-lg w-fit">
         Descargar CV </a>
        </div>
        <div>
        <Image
            src="/foto-perfil.jpg"
            alt="Foto de perfil"
            width={200}
            height={200}
            className="rounded-full" 
/>
        </div>
        </section>
    )
}

