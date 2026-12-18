import bcrypt from 'bcrypt';
import colors from 'colors'

export const hashPassword =  async (password)=>{
     try {
          const saltRounds = 10;
          const hashedPassword = await  bcrypt.hash(password,saltRounds);
          return hashedPassword;
     } catch (error) {
          console.log("Failed to hash password".red, error)
     }
}

export const comparePassword = async (password, hashedPassword)=>{
     try {
          return  bcrypt.compare(password, hashedPassword);          
     } catch (error) {
          console.log("Failed to Compare Password".red, error);
          
     }
}