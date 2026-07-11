export const validarUsuarios = (nombre: string, contraseña: string, correo: string): void => {
    if (/\d/.test(nombre)) {
            throw new Error("El nombre no puede tener números.");
        }
        if (nombre.trim() === "") {
            throw new Error("El nombre no puede estar vacío.");
        }
        if (nombre.length < 3) {
            throw new Error("El nombre debe tener al menos 3 caracteres.");
        }
        if (correo.trim() === "") {
            throw new Error("El correo no puede estar vacío.");
        }
        if (contraseña.trim() === "") {
            throw new Error("La contraseña no puede estar vacía.");
        }
        if (correo.length < 5) {
            throw new Error("El correo debe tener al menos 5 caracteres.");
        }
        if (contraseña.length < 8) {
            throw new Error("La contraseña debe tener al menos 8 caracteres.");
        }
        if (!correo.includes("@")) {
            throw new Error("El correo debe contener un símbolo @.");
        }
        if (!correo.includes(".")) {
            throw new Error("El correo debe contener un punto.");
        }
    }

export const validarIdUsuario = (id: number): void => {
    if (isNaN(id)) {
        throw new Error("El ID debe ser un número.");
    }
    if (id < 0) {
        throw new Error("El ID no puede ser negativo.");
    }
    if (!Number.isInteger(id)) {
        throw new Error("El ID debe ser un número entero.");
    }
}