import PromptSync from "prompt-sync";
const prompt = PromptSync();
import { crearUsuario, listarUsuarios, buscarUsuarioPorId, editarUsuario, eliminarUsuario } from "../services/UserService";

const readNumber = (message: string): number => {
    return Number(prompt(message));
}

export const createUser = (): void => {
    const name = prompt("Ingrese el nombre del usuario: ");
    const password = prompt("Ingrese la contraseña del usuario: ");
    const email = prompt("Ingrese el correo del usuario: ");
    const user = crearUsuario(name, password, email);
    console.table(user);
}

export const listUsers = (): void => {
    const users = listarUsuarios();
    if (users.length === 0) {
        console.log("No hay usuarios registrados.");
        return;
    }
    console.table(users);
}

export const searchUser = (): void => {
    const id = readNumber("Ingrese el ID del usuario: ");
    const user = buscarUsuarioPorId(id);
    if (!user) {
        console.log("Usuario no encontrado.");
        return;
    }
    console.log("Usuario encontrado:");
    console.table(user);
}

export const updateUser = (): void => {
    const id = readNumber("Ingrese el número de usuario que desea editar: ");
    if (isNaN(id)) {
        console.error("El ID ingresado es inválido. Ingréselos nuevamente.")
        return;
    }
    const newName = prompt("Ingrese el nombre del usuario: ");
    const newPassword = prompt("Ingrese la contraseña del usuario: ");
    const newEmail = prompt("Ingrese el correo del usuario: ");
    if (!buscarUsuarioPorId(id)) {
        console.log("Usuario no encontrado");
        return;
    }
    const user = editarUsuario(id, newName, newPassword, newEmail);
    console.table(user);
}

export const deleteUserById = (): void => {
    const id = readNumber("Ingrese el número de usuario que desea eliminar: ");

    if (!buscarUsuarioPorId(id)) {
        console.log("Usuario no encontrado");
        return;
    }
    eliminarUsuario(id);
}
