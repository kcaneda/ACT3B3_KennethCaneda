import PromptSync from "prompt-sync";
const prompt = PromptSync();
import { crearProducto, listarProductos, buscarProductoPorId, editarProducto, eliminarProducto } from "../services/ProductService";

const readNumber = (message: string): number => {
    return Number(prompt(message));
}

export const createProduct = (): void => {
    const name = prompt("Ingrese el nombre del producto: ");
    const price = readNumber("Ingrese el precio del producto: ");
    const stock = readNumber("Ingrese el stock del producto: ");
    const product = crearProducto(name, price, stock);

    console.table(product);
}

export const listProducts = (): void => {
    const products = listarProductos();
    if (products.length === 0) {
        console.log("No hay productos registrados.");
        return;
    }
    console.table(products);
}

export const searchProduct = (): void => {
    const id = readNumber("Ingrese el ID del producto: ");
    const product = buscarProductoPorId(id);
    if (!product) {
        console.log("Producto no encontrado.");
        return;
    }
    console.log("Producto encontrado:");
    console.table(product);
}

export const updateProduct = (): void => {
    const id = readNumber("Ingrese el número de producto que desea editar: ");
    if (isNaN(id)) {
        console.error("El ID ingresado es inválido. Ingréselos nuevamente.")
        return;
    }
    const newName = prompt("Ingrese el nombre del producto: ");
    const newPrice = readNumber("Ingrese el precio del producto: ");
    const newStock = readNumber("Ingrese el stock del producto: ");
    if (!buscarProductoPorId(id)) {
        console.log("Producto no encontrado");
        return;
    }
    const product = editarProducto(id, newName, newPrice, newStock);
    console.table(product);
}

export const deleteProductById = (): void => {
    const id = readNumber("Ingrese el número de producto que desea eliminar: ");

    if (!buscarProductoPorId(id)) {
        console.log("Producto no encontrado");
        return;
    }
    eliminarProducto(id);
}
