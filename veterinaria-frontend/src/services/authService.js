import api from './api';
export const registrarUsuario=async datos=>(await api.post('/auth/register',datos)).data;
export const iniciarSesion=async datos=>(await api.post('/auth/login',datos)).data;
export const confirmarCuenta=async token=>(await api.post(`/auth/confirm/${encodeURIComponent(token)}`)).data;
export const obtenerPerfil=async ()=>(await api.get('/auth/perfil')).data;
