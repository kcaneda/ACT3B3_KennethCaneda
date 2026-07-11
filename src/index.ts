import PromptSync from "prompt-sync";
const prompt = PromptSync();
import { clientCreate, clientsList, clientSearch, clientDelete, clientUpdate } from "./controllers/ClientController";
import { createProduct, listProducts, searchProduct, updateProduct, deleteProductById } from "./controllers/ProductController";
import { createUser, listUsers, searchUser, updateUser, deleteUserById } from "./controllers/UserController";
import { log } from "node:console";

const ocpionesPrincipales = "Menú de Opciones: \n1. Manejar Usuarios\n2. Manejar Productos\n3. Manejar Clientes\n4. Salir\n";
let opcion: number;
const menuPrincipal = (): void => {
    console.log(ocpionesPrincipales);
    opcion = Number(prompt("Seleccione una opción: "));
    switch (opcion) {
        case 1:
            menuUsuarios();
            break;
        case 2:
            menuProductos();
            break;
        case 3:
            menuClientes();
            break;
        case 4:
            console.log("Saliendo del programa...");
            break;
        default:
            console.log("Opción inválida. Intente nuevamente.");
            menuPrincipal();
            break;
    }
}

const opcionesUsuarios = "Menu de Opciones: \n1. Crear Usuario\n2. Listar Usuarios\n3. Buscar Usuario por ID\n4. Editar Usuario\n5. Eliminar Usuario\n6. Volver al menú principal\n";
let opcionUsuario: number;
const menuUsuarios = (): void => {
    console.log(opcionesUsuarios);
    opcionUsuario = Number(prompt("Seleccione una opción: "));
    switch (opcionUsuario) {
        case 1:
            createUser();
            menuUsuarios();
            break;
        case 2:
            listUsers();
            menuUsuarios();
            break;
        case 3:
            searchUser();
            menuUsuarios();
            break;
        case 4:
            updateUser();
            menuUsuarios();
            break;
        case 5:
            deleteUserById();
            menuUsuarios();
            break;
        case 6:
            menuPrincipal();
            break;
        default:
            console.log("Opción inválida. Intente nuevamente.");
            menuUsuarios();
            break;
    }
}

const opcionesProductos = "Menu de Opciones: \n1. Crear Producto\n2. Listar Productos\n3. Buscar Producto por ID\n4. Editar Producto\n5. Eliminar Producto\n6. Volver al menú principal\n";
let opcionProducto: number;
const menuProductos = (): void => {
    console.log(opcionesProductos);
    opcionProducto = Number(prompt("Seleccione una opción: "));
    switch (opcionProducto) {
        case 1:
            createProduct();
            menuProductos();
            break;
        case 2:
            listProducts();
            menuProductos();
            break;
        case 3:
            searchProduct();
            menuProductos();
            break;
        case 4:
            updateProduct();
            menuProductos();
            break;
        case 5:
            deleteProductById();
            menuProductos();
            break;
        case 6:
            menuPrincipal();
            break;
        default:
            console.log("Opción inválida. Intente nuevamente.");
            menuProductos();
            break;
    }
}

const opcionesClientes = "Menu de Opciones: \n1. Crear Clientes\n2. Listar Clientes\n3. Buscar Cliente por ID\n4. Editar Cliente\n5. Eliminar Cliente\n6. Volver al menú principal";
let opcionCliente: number;
const menuClientes = (): void => {
    console.log(opcionesClientes);
    opcionCliente = Number(prompt("Seleccione una opción: "));
    switch (opcionCliente) {
        case 1:
            clientCreate();
            menuClientes();
            break;
        case 2:
            clientsList();
            menuClientes();
            break;
        case 3:
            clientSearch();
            menuClientes();
            break;
        case 4:
            clientUpdate();
            menuClientes();
            break;
        case 5:
            clientDelete();
            menuClientes();
            break;
        case 6:
            menuPrincipal();
            break;
        default:
            console.log("Opción inválida. Intente nuevamente.");
            menuClientes();
            break;
    }
}

menuPrincipal();