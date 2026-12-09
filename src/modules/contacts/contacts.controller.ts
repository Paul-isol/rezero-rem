import { createContactSchema, updateContactSchema } from "./contacts.schema";
import contactsService from "./contacts.service";
import type { Response, Request } from "express";

type ContactServiceType = typeof contactsService

const TEMP_USER_ID = 1

class ContactController {
    constructor(private contactService: ContactServiceType) {}

    // list contacts
    async list(req: Request, res: Response) {
        const contacts = await this.contactService.list(TEMP_USER_ID)
        return res.status(200).json({success: true, data: contacts})
    }

    // get contact under a user
    async get(req: Request, res: Response) {
        const id = Number(req.params.id)

        if(Number.isNaN(id)) return res.status(400).json({success: false, message: "Id inválido"})

        const contact = await this.contactService.get(id, 1)

        if (!contact) return res.status(404).json({success: false, message: "Contato não encontrado"})

        return res.status(200).json({success: true, data: contact})
    }

    // create contact under a user
    async create(req: Request, res: Response) {
        const validation = createContactSchema.safeParse(req.body)

        if(!validation.success) {
            return res.status(400).json({success: false, message: "Dados inválidos", errors: validation.error.issues})
        }

        const contact = await this.contactService.create(validation.data, TEMP_USER_ID)
        return res.status(201).json({success: true, data: contact})
    }

    // update contact under a user
    async update(req: Request, res: Response) {
        const id = Number(req.params.id)

        if(Number.isNaN(id)) return res.status(400).json({success: false, message: "Id inválido"})

        const validation = updateContactSchema.safeParse(req.body)

        if(!validation.success) {
            return res.status(400).json({success: false, message: "Dados inválidos", errors: validation.error.issues})
        }

        const contact = await this.contactService.update(id, validation.data, TEMP_USER_ID)

        if(!contact) {
            return res.status(404).json({success: false, message: "Contato não encontrado"})
        }
        
        return res.status(200).json({success: true, data: contact})
    }

    // delete contact under a user
    async delete(req: Request, res: Response) {
        const id = Number(req.params.id)

        if(Number.isNaN(id)) return res.status(400).json({success: false, message: "Id inválido"})

        const result = await this.contactService.delete(id, TEMP_USER_ID)

        if(!result) {
            return res.status(404).json({success: false, message: "Contato não encontrado"})
        }

        return res.status(204).json({success: true, message: "Contato deletado com sucesso"})
    }
}

export default new ContactController(contactsService)