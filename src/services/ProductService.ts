import { Producto } from "../model/ProductModel";
import { listaProductos } from "../data/ProductData";
import { validarProductos, validarIdProducto } from "../validations/ProductValidations";

let nextId = 1;

export const crearProducto = (nombre: string, precio: number, stock: number): Producto | undefined => {
    try {
        validarProductos(nombre, precio, stock);
        const producto: Producto = {
            id: nextId,
            nombre: nombre,
            precio: precio,
            stock: stock
        }
        listaProductos.push(producto);
        nextId++;
        console.log("Producto creado correctamente.");
        return producto;
    } catch (error: any) {
        if (error instanceof Error) {
            console.error("Error al crear el producto: " + error.message)
            return undefined;
        }
    }
};

export const listarProductos = (): Producto[] => {
    return listaProductos;
}

export const buscarProductoPorId = (id: number): Producto | undefined => {
    try {
        validarIdProducto(id);
        return listaProductos.find(listaProductos => listaProductos.id === id);
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error al buscar el producto: " + error.message)
        }
    }
}

export const editarProducto = (id: number, nuevoNombre: string, nuevoPrecio: number, nuevoStock: number): Producto | undefined => {
    try {
        validarProductos(nuevoNombre, nuevoPrecio, nuevoStock);
        validarIdProducto(id);
        const producto = buscarProductoPorId(id);
        if (!producto) {
            return undefined;
        }
        producto.nombre = nuevoNombre;
        producto.precio = nuevoPrecio;
        producto.stock = nuevoStock;
        console.log("Producto editado correctamente.");
        return producto;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error al editar el producto: " + error.message)
        }
    }
}

export const eliminarProducto = (id: number): void | undefined => {
    try {
        validarIdProducto(id);
        const producto = buscarProductoPorId(id);
        if (!producto) {
            console.log("Producto no encontrado.")
            return undefined;
        }
        listaProductos.splice(listaProductos.indexOf(producto), 1)
        console.log("Producto eliminado correctamente.");
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error al eliminar el producto: " + error.message)
        }
    }
}