import Aside from "../components/Aside"
import { useState } from "react"
import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom"


interface Emprendimiento{
    id: number;
    titulo: string;
    descripcion: string;
    fechaCreacion: string;
}

export default function MisEmprendimientos(){
    const[emprendimientos, setEmprendimientos] = useState<Emprendimiento[]>([
        {
            id:1,
            titulo: "Ayegurumi",
            descripcion: "Comisión de muñecos tejidos con crochet",
            fechaCreacion:"2025-16-10",
        },
        {
            id: 2,
            titulo: "TechBoost",
            descripcion: "Consultoría para startups tecnológicas.",
            fechaCreacion: "2025-09-20",
        }
    ])
    return(
        <div className="flex flex-row h-screen">
            <Aside userType="emprendedor" onLogout={() => {}}/>
            
            <div className="w-[2px] h-[85%] m-auto bg-[#0e2bd370] mx-4 rounded-full"></div>

            <main className="flex-1 p-10 mt-5">
                <h1 className="text-3xl font-bold text-white mb-10">Mis Emprendimientos</h1>
                
                {emprendimientos.length === 0 ? (
                    <Link 
                        to="/agregar-emprendimiento" 
                        className="flex flex-col items-center justify-center border-2 border-dashed border-gray-400 bg-white rounded-2xl shadow-sm h-64 hover:border-blue-500 hover:bg-blue-50 transition-colors"
                    >
                        <FaPlus className="text-4xl text-blue-500 mb-3"/>
                        <p className="text-lg font-semibold text-gray-600">Agregar emprendimiento</p>
                    </Link>
                ):(
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg-grid-cols-3 gap-6">
                        {emprendimientos.map((e) => (
                            <div key={e.id} className="bg-[#0f1327] rounded-2xl shadow-md hover:shadow-lg p-6 transition-all cursor-pointer hover:-translate-y-1">
                                <h2 className="text-2xl font-bold text-[#0e2ee4] mb-2">{e.titulo}</h2>
                                <p className="text-white mb-4">{e.descripcion}</p>
                                <p className="text-gray-400 font-medium">Creado el: {e.fechaCreacion}</p>
                            </div>
                        ))}

                        <Link to="/agregar-emprendimiento" className="flex flex-col items-center justify-center border-2 border-dashed border-gray-400 bg-transparent rounded-2xl shadow-sm hover:border-[#0e2cd3] hover:bg-[#ececec] transition-colors">
                        <FaPlus className="text-3xl text-[#0e2cd3] mb-3"/>
                        <p className="text-lg font-semibold text-gray-600">Agregar nuevo emprendimiento</p>
                        </Link>
                    </div>
                )}
            </main>

            
        </div>
    )
}