import { Router } from 'express'
import {  signup } from './auth.service.js';
import { successResponse } from '../../common/utils/index.js';
const router = Router(); 
router.post("/signup", async (req, res, next) => {
    const result = await signup(req.body)
    return  successResponse( {res, status:201, data:{ accont }})
})


router.post("/login", async (req, res, next) => {
    const result = await login(req.body)
    return  successResponse( {res, data:{ accont }})
})



export default router