import type { IncomingMessage, ServerResponse } from "http";
import { productController } from "../controller/product.controller";
import { sendResponse } from "../utility/sendResponse";

export const routeHnadler = (req: IncomingMessage, res: ServerResponse) => {
    // console.log(req.url) // '/ , '/user', '/product'
    // console.log(req.method)  // "GET" , "POST" , "DELETE"

    const url = req.url;
    const method = req.method;

    if (url === '/' && method === "GET") {
        sendResponse(res, 200, true, "This is root route.")
    } else if (url === 'products' || url?.startsWith('/products')) {

        productController(req, res)
    }
    else {
        sendResponse(res, 404, false, "Route not Found!!!",)
    }
}