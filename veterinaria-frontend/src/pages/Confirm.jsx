import logoDog from '../assets/dog-hand.webp'
import {useState} from 'react'
import {confirmarCuenta} from '../services/authService'
import {Link, useParams} from 'react-router'


export const Confirm = () => {
    const {token} = useParams();
    const [mensaje, setMensaje] = useState("");
    const [confirmado, setConfirmado] = useState(false);
    const [cargando, setCargando] = useState(false);
    async function confirmar() {
        setCargando(true);
        try { const datos = await confirmarCuenta(token); setMensaje(datos.mensaje); setConfirmado(true); }
        catch(error) { setMensaje(error.response?.data?.mensaje || error.message); }
        finally { setCargando(false); }
    }
    return (
        
        <div className="flex flex-col items-center justify-center h-screen">

            <img className="object-cover h-80 w-80 rounded-full border-4 border-solid border-slate-600" src={logoDog} alt="image description"/>

            <div className="flex flex-col items-center justify-center">
                <p className="text-3xl md:text-4xl lg:text-5xl text-gray-800 mt-12">Confirmación de correo</p>
                <p className="md:text-lg lg:text-xl text-gray-600 mt-8">{mensaje || "Confirma tu cuenta para iniciar sesión"}</p>
                {!confirmado && <button disabled={cargando} onClick={confirmar} className="p-3 bg-gray-600 text-white rounded-xl">Confirmar cuenta</button>}
                <Link to="/login" className="p-3 m-5 w-full text-center bg-gray-600 text-slate-300 border rounded-xl hover:scale-110 duration-300 hover:bg-gray-900 hover:text-white">Login</Link>
            </div>

        </div>
    )
}