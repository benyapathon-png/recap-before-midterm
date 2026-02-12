import { z } from 'zod'

export const registerValidator = z.object({
    username: z.string().min(4,"please input username at least 4 leters"),
    password: z.string().min(6,"please input password at least 6 letters"),
    email: z.email("please input email"),
    phone: z.string().regex(/^[0-9{10}$]/,"please input phone number")
})
