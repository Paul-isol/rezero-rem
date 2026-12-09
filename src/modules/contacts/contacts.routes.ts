import { Router } from "express";
import type { Request, Response } from "express";
import contactController from "./contacts.controller";


const contactRoute = Router()

contactRoute.get("/", (req: Request, res: Response) => {
    return contactController.list(req, res)
})

contactRoute.get("/:id", (req: Request, res: Response) => {
    return contactController.get(req, res)
})

contactRoute.post("/", (req: Request, res: Response) => {
    return contactController.create(req, res)
})

contactRoute.put("/:id", (req: Request, res: Response) => {
    return contactController.update(req, res)
})

contactRoute.delete("/:id", (req: Request, res: Response) => {
    return contactController.delete(req, res)
})

export default contactRoute;