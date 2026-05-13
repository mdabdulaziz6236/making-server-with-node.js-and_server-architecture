import path from "path"
import fs from "fs"

const filePath = path.join(process.cwd(), "./src/database/db.json")

export const readProduct = () => {
    // console.log(process.cwd())
    // console.log(filePath)
    const products = fs.readFileSync(filePath, 'utf-8')

    return JSON.parse(products)
}

export const insertProduct = (payload: any) => {
    const stringifiedData = JSON.stringify(payload, null, 2);

    fs.writeFileSync(filePath, stringifiedData);
}