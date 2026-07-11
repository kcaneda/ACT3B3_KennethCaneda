import { Usuario } from "../model/UserModel";
import { listaUsuarios } from "../data/UserData";
import { validarUsuarios, validarIdUsuario } from "../validations/UserValidations";

let nextId = 1;

export const crearUsuario = (nombre: string, contraseña: string, correo: string): Usuario | undefined => {
    try {
        validarUsuarios(nombre, contraseña, correo);
        const usuario: Usuario = {
            id: nextId,
            nombre: nombre,
            contraseña: contraseña,
            correo: correo
        }
        listaUsuarios.push(usuario);
        console.log("Usuario creado correctamente.");
        nextId++;
        return usuario;
    } catch (error: any) {
        if (error instanceof Error) {
            console.error("Error al crear el usuario: " + error.message)
            return undefined;
        }
    }
};

export const listarUsuarios = (): Usuario[] => {
    return listaUsuarios;
}

export const buscarUsuarioPorId = (id: number): Usuario | undefined => {
    try {
        validarIdUsuario(id);
        return listaUsuarios.find(listaUsuarios => listaUsuarios.id === id);
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error al buscar el usuario: " + error.message)
        }
    }
}

export const editarUsuario = (id: number, nuevoNombre: string, nuevaContraseña: string, nuevoCorreo: string): Usuario | undefined => {
    try {
        validarUsuarios(nuevoNombre, nuevaContraseña, nuevoCorreo);
        validarIdUsuario(id);
        const usuario = buscarUsuarioPorId(id);
        if (!usuario) {
            return undefined;
        }
        usuario.nombre = nuevoNombre;
        usuario.contraseña = nuevaContraseña;
        usuario.correo = nuevoCorreo;
        console.log("Usuario editado correctamente.");
        return usuario;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error al editar el usuario: " + error.message)
        }
    }
}

export const eliminarUsuario = (id: number): void | undefined => {
    try {
        validarIdUsuario(id);
        const usuario = buscarUsuarioPorId(id);
        if (!usuario) {
            console.log("Usuario no encontrado.")
            return undefined;
        }
        listaUsuarios.splice(listaUsuarios.indexOf(usuario), 1)
        console.log("Usuario eliminado correctamente.");
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error al eliminar el usuario: " + error.message)
        }
    }
}