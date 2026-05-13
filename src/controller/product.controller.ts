import type { IncomingMessage, ServerResponse } from "http";
import { insertProduct, readProduct } from "../service/product.service";
import type { IProduct } from "../types/product.type";
import { parseBody } from "../utility/parseBody";
import { sendResponse } from "../utility/sendResponse";

// export const productController = async (req: IncomingMessage, res: ServerResponse) => {
//     // console.log("Request", req)
//     const url = req.url;
//     const method = req.method;
//     // products => /product/1 => ["", "product","1"]
//     const urlParts = url?.split('/');
//     const id = urlParts && urlParts[1] === 'products' ? Number(urlParts[2]) : null

//     // Get All Products
//     if (url === '/products' && method === "GET") {
//         const products = readProduct()
//         try {
//             sendResponse(res, 200, true, "Products retrived successfully.", products)
//         } catch (error) {
//             sendResponse(res, 500, false, "Something went wrong!.")
//         }

//     } else if (method === "GET" && id !== null) {
//         const products = readProduct()
//         const product = products.find((p: IProduct) => p.id === id)
//         if (!product) {
//             return sendResponse(res, 404, false, "Products not found.")
//         }

//         try {
//             sendResponse(res, 200, true, "Product retrived successfully.", product)
//         } catch (error) {
//             sendResponse(res, 500, false, "Something went wrong!.")
//         }

//     } else if (method === "POST" && url === '/products') {
//         const products = readProduct()
//         const body = await parseBody(req)
//         const newProduct = {
//             id: Date.now(),
//             ...body

//         }
//         // console.log(newProduct)
//         products.push(newProduct)
//         insertProduct(products)
//         // console.log(products)
//         // console.log("Body", body)
//         try {
//             sendResponse(res, 200, true, "Products retrived successfully.", newProduct)
//         } catch (error) {
//             sendResponse(res, 500, false, "Something went wrong!.")
//         }


//     } else if (method === "PUT" && id !== null) {
//         const body = await parseBody(req);
//         const products = readProduct()
//         const index = products.findIndex((p: IProduct) => p.id === id)
//         if (index < 0) {
//             sendResponse(res, 404, false, "Products not found.")
//         }
//         products[index] = { id: id, ...body }
//         // console.log()
//         insertProduct(products)
//         try {
//             sendResponse(res, 200, true, "Product updated successfully.", products[index])
//         } catch (error) {
//             sendResponse(res, 500, false, "Something went wrong!.")
//         }


//     } else if (method === "DELETE" && id !== null) {
//         const products = readProduct()
//         const index = products.findIndex((p: IProduct) => p.id === id)
//         if (index < 0) {
//             sendResponse(res, 404, false, "Products not found.")
//         }
//         products.splice(index, 1)
//         // console.log(products)
//         insertProduct(products)
//         sendResponse(res, 200, true, "Product deleted successfully.")

//     } else {
//         sendResponse(res, 500, false, "Internal Server Error.");
//     }



// }


export const productController = async (req: IncomingMessage, res: ServerResponse) => {
    const { url, method } = req;

    // Improved URL parsing: /products/123 -> ["", "products", "123"]
    const urlParts = url?.split('/') || [];
    const id = (urlParts[1] === 'products' && urlParts[2]) ? Number(urlParts[2]) : null;

    try {
        // GET ALL
        if (url === '/products' && method === "GET") {
            const products = readProduct();
            return sendResponse(res, 200, true, "Products retrieved successfully.", products);
        }

        // GET SINGLE
        if (method === "GET" && id !== null) {
            const products = readProduct();
            const product = products.find((p: IProduct) => p.id === id);
            if (!product) return sendResponse(res, 404, false, "Product not found.");
            return sendResponse(res, 200, true, "Product retrieved successfully.", product);
        }

        // CREATE (POST)
        if (method === "POST" && url === '/products') {
            const body = await parseBody(req);
            console.log(body)
            const products = readProduct();
            const newProduct = { id: Date.now(), ...body };

            products.push(newProduct);
            insertProduct(products);
            return sendResponse(res, 201, true, "Product created successfully.", newProduct);
        }

        // UPDATE (PUT)
        if (method === "PUT" && id !== null) {
            const body = await parseBody(req);
            console.log(body)
            const products = readProduct();
            const index = products.findIndex((p: IProduct) => p.id === id);

            if (index < 0) return sendResponse(res, 404, false, "Product not found.");

            products[index] = { id: id, ...body };
            insertProduct(products);
            return sendResponse(res, 200, true, "Product updated successfully.", products[index]);
        }

        // DELETE
        if (method === "DELETE" && id !== null) {
            const products = readProduct();
            const index = products.findIndex((p: IProduct) => p.id === id);

            if (index < 0) return sendResponse(res, 404, false, "Product not found.");

            products.splice(index, 1);
            insertProduct(products);
            return sendResponse(res, 200, true, "Product deleted successfully.");
        }

        // 404 for unknown routes
        sendResponse(res, 404, false, "Route not found.");

    } catch (error) {
        console.error(error);
        sendResponse(res, 500, false, "Internal Server Error.");
    }
};