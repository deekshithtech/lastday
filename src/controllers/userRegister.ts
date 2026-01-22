import { Request,Response } from "express";
import * as logic from '../modules/employee/employee.service'

export const userRegister=async(req:Request,res:Response)=>{
  try {
       const userData=req.body
     const result=await logic.registerUser(userData)
    return res.status(200).json({
        success:true,
        data:result
    })
    
  } catch (err:any) {
    res.status(400).json({ message: err.message });
  }
 
}

