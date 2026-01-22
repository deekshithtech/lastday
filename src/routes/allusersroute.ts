import { Router } from "express";
const router=Router()
import * as controllers from "../controllers/userRegister"
// router.get('/get',controllers.create_user)
router.post('/register',controllers.userRegister)

export default router