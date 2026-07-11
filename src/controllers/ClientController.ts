import PromptSync from "prompt-sync";
const prompt = PromptSync();
import { crearCliente, listarClientes, buscarClientePorId, editarCliente, eliminarCliente } from "../services/ClientService";

const readNumber = (message: string): number => {
    return Number(prompt(message));
}

export const clientCreate = (): void => {
    const name = prompt("Ingrese el nombre del cliente: ");
    const lastName = prompt("Ingrese el apellido del cliente: ");
    const age = readNumber("Ingrese la edad del cliente: ");
    const client = crearCliente(name, lastName, age);

    console.table(client);
}

export const clientsList = (): void => {
    const clients = listarClientes();
    if (clients.length === 0) {
        console.log("No hay clientes registrados.");
        return;
    }
    console.table(clients);
}

export const clientSearch = (): void => {
    const id = readNumber("Ingrese el ID del cliente: ");
    const client = buscarClientePorId(id);
    if (!client) {
        console.log("Cliente no encontrado.");
        return;
    }
    console.log("Cliente encontrado:");
    console.table(client);
}

export const clientUpdate = (): void => {
    const id = readNumber("Ingrese el número de cliente que desea editar: ");
    const newName = prompt("Ingrese el nombre del cliente: ");
    const newLastName = prompt("Ingrese el apellido del cliente: ");
    const newAge = readNumber("Ingrese la edad del cliente: ");
    if (!buscarClientePorId(id)) {
        console.log("Cliente no encontrado");
        return;
    }
    const client = editarCliente(id, newName, newLastName, newAge);
    console.table(client);
}

export const clientDelete = (): void => {
    const id = readNumber("Ingrese el número de cliente que desea eliminar: ");
    if (!buscarClientePorId(id)) {
        console.log("Cliente no encontrado");
        return;
    }
    eliminarCliente(id);
}