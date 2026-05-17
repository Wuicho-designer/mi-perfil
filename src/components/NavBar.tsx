type NavBarProps = {
    nombre: string
}


export default function NavBar({nombre}: NavBarProps){
    return(
        <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
            <span className="font-bold text-lg">{nombre}</span>
            <ul className="flex gap-6">
                <li><a href="/">Inicio</a></li>
                <li><a href="/sobre-mi">Sobre mi</a></li>
                <li><a href="/Proyectos">Proyectos</a></li>
            </ul>
        </nav>

    )
}