import { eq, sql } from "drizzle-orm";
import { db } from "../../db";
import { employees1,userDetails,users} from "../../db/schema/employee.schema";


// export const getEmployees = async () => {
//     const result=await db.insert(employees1).values({
//       name:"rahile",
//       email:"rahile@gmail.com"

//     })
//   console.log(typeof result);
  
//   return  result
// };

export const registerUser=async(data:any[])=>{
 const user=await db.select()
 .from(users)
 .where(eq(users.password,"charlie123"))
  return user
}



