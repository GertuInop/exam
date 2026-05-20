import userService from "../services/user.service.ts"

class UserController {
    async getAllUsers(req: any, res: any) {
        try {
            const users = await userService.getAllUsers()
            return res.json(users)
        } catch (e) {
            return res.json(`Ошибка получения пользователей, ${e}`)
        }
    }

    async getUserById(req: any, res: any) {
        try {
            const id = req.params.id
            const user = await userService.getUserById(id)
            return res.json(user)
        } catch (e) {
            return res.json(`Ошибка получения пользователей, ${e}`)
        }
    }

    async createUser(req: any, res: any) {
        try {
            const data = req.body
            const user = await userService.createUser(data)
            return res.json(user)
        } catch (e) {
            return res.json(`Ошибка создания пользователя, ${e}`)
        }
    }

    async updateUser(req: any, res: any) {
        try {
            const id = req.params.id
            const data = req.body
            const user = await userService.updateUser(id, data)
            return res.json(user)
        } catch (e) {
            return res.json(`Ошибка создания пользователя, ${e}`)
        }
    }

    async login(req: any, res: any) {
        try {
            const data = req.body
            const response = await userService.login(data.login, data.password)
            return res.json(response)
        } catch (e) {
            return res.json(`Ошибка авторизации пользователя, ${e}`)
        }
    }
}

export default new UserController()