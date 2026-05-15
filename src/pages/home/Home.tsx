function Home() {
    return (
        <>
            <div className="bg-[#387f6a] flex justify-center min-h-[80vh] px-20">
                <div className='container grid grid-cols-2 text-white'>
                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className='text-5xl font-bold'>
                            Projeto Farmácia
                        </h2>
                        <p className='text-xl'>
                            Medicamentos, beleza, higiene pessoal e muito mais!
                        </p>

                        </div>

                    <div className="flex justify-center items-center">
                        <img 
                            src="https://ik.imagekit.io/jubgx/farmacia-principal.png" 
                            alt="Imagem Página Home" 
                            className='w-2/3 object-contain'
                        />
                        </div>
                    </div>
                </div>
        </>
    )
}

export default Home