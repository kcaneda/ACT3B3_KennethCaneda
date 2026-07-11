import { Cliente } from "../model/ClientModel";
import { listaClientes } from "../data/ClientData";
import { validarClientes, validarIdCliente } from "../validations/ClientValidations";

let nextId = 1;

export const crearCliente = (nombre: string, apellido: string, edad: number): Cliente | undefined => {
    try {
        validarClientes(nombre, apellido, edad)
        const cliente: Cliente = {
            id: nextId,
            nombre: nombre,
            apellido: apellido,
            edad: edad
        }
        listaClientes.push(cliente);
        console.log("Cliente creado correctamente.");
        nextId++;
        return cliente;
    } catch (error: any) {
        if (error instanceof Error) {
            console.error("Error al crear el cliente: " + error.message)
            return undefined;
        }
    }
};

export const listarClientes = (): Cliente[] => {
    return listaClientes;
}

export const buscarClientePorId = (id: number): Cliente | undefined => {
    try {
        validarIdCliente(id);
        return listaClientes.find(listaClientes => listaClientes.id === id);
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error al buscar el cliente: " + error.message)
        }
    }
}

export const editarCliente = (id: number, nuevoNombre: string, nuevoApellido: string, nuevaEdad: number): Cliente | undefined => {
    try {
        validarClientes(nuevoNombre, nuevoApellido, nuevaEdad);
        validarIdCliente(id);
        const cliente = buscarClientePorId(id);
        if (!cliente) {
            return undefined;
        }
        cliente.nombre = nuevoNombre;
        cliente.apellido = nuevoApellido;
        cliente.edad = nuevaEdad;
        console.log("Cliente editado correctamente.");
        return cliente;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error al editar el cliente: " + error.message)
        }
    }
}

export const eliminarCliente = (id: number): void | undefined => {
    try {
        validarIdCliente(id);
        const cliente = buscarClientePorId(id);
        if (!cliente) {
            console.log("Cliente no encontrado.")
            return undefined;
        }
        listaClientes.splice(listaClientes.indexOf(cliente), 1)
        console.log("Cliente eliminado correctamente.");
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error al eliminar el cliente: " + error.message)
        }
    }
}
