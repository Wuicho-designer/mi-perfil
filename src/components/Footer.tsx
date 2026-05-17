type FooterProps = {
    nombre: string
    email: string
    telefono: string
    github: string
}

export default function Footer({nombre, email, telefono, github}: FooterProps){
    return(
        <footer className="bg-gray-900 text-white text-center py-6">
         <div className="flex flex-col items-center justify-center gap-4 max-w-lg mx-auto font-bold">  
        <p className="max-w-md text-white-300">{nombre}</p>
        <p className="max-w-md text-white-300">{email}</p>
        <p className="max-w-md text-white-300">{telefono}</p>
        <a href={github} target="_blank" rel="noopener noreferrer">
            GitHub
        </a>
        </div>
        </footer>
    )
}