export const validarClientes = (nombre: string, apellido: string, edad: number): void => {
    if (!/\d/.test(nombre)) {
        {
            throw new Error("El nombre no puede tener números.");
        }
        if (nombre.trim() === "") {
            throw new Error("El nombre no puede estar vacío.");
        }
        if (nombre.length < 3) {
            throw new Error("El nombre debe tener al menos 3 caracteres.");
        }
        if (!/\d/.test(apellido)) {
            throw new Error("El apellido no puede tener números.");
        }
        if (apellido.trim() === "") {
            throw new Error("El apellido no puede estar vacío.");
        }
        if (apellido.length < 3) {
            throw new Error("El apellido debe tener al menos 3 caracteres.");
        }
        if (isNaN(edad)) {
            throw new Error("La edad debe ser un número.");
        }
        if (edad < 0) {
            throw new Error("La edad no puede ser negativa.");
        }
        if (!Number.isInteger(edad)) {
            throw new Error("La edad debe ser un número entero.");
        }
    }
}

export const validarIdCliente = (id: number): void => {
    if (isNaN(id)) {
        throw new Error("El ID debe ser un número.");
    }
    if (id < 0) {
        throw new Error("El ID no puede ser negativo.");
    }
    if(!Number.isInteger(id)){
        throw new Error("El ID debe ser un número entero.");
    }
}