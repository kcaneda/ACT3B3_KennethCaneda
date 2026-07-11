export const validarProductos = (nombre: string, precio: number, stock: number): void => {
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
        if (precio <= 0) {
            throw new Error("El precio debe ser un número positivo.");
        }
        if (stock < 0) {
            throw new Error("El stock no puede ser negativo.");
        }
        if (!Number.isInteger(stock)) {
            throw new Error("El stock debe ser un número entero.");
        }
        if (isNaN(precio)) {
            throw new Error("El precio debe ser un número.");
        }
        if (isNaN(stock)) {
            throw new Error("El stock debe ser un número.");
        }
        if(stock.toString().trim() === ""){
            throw new Error("El stock no puede estar vacío.");
        }
        if(precio.toString().trim() === ""){
            throw new Error("El precio no puede estar vacío.");
        }
    }
}

export const validarIdProducto = (id: number): void => {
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