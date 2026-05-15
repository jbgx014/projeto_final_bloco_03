import { Link } from "react-router-dom"

function Navbar() {
    return (
        <>
            <div className='w-full flex justify-center py-4
                           bg-[#255245] text-white'>

                <div className="max-w-7xl w-full flex items-center justify-between text-lg px-8">
                    <Link to='/home' className="text-2xl font-bold">Projeto Farmácia</Link>

                    <div className="flex gap-8">
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                        <span>Cadastrar Categorias</span>
                        <span>Perfil</span>
                        <span>Sair</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar