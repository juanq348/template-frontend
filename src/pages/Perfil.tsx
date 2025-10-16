import Aside from "../components/Aside"

export default function Perfil(){
    return(
        <div className="flex flex-row h-screen">
            <Aside/>

            <div className="w-[2px] h-[85%] m-auto bg-[#0e2bd370] mx-4 rounded-full"></div>

            <div className="flex-1 p-8 text-white">
                <h1 className="text-3xl font-bold">Mi Perfil</h1>
            </div>
        </div>
    )
}