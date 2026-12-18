import mongoose from 'mongoose';
import colors from 'colors'
const connectDB = async ()=>{
     try {
          const conn = await mongoose.connect(process.env.MONGO_URL).then(console.log(`Database Connection Successfully`.green))
          
     } catch (e) {
          console.log(`Failed to Connect MONGODB Server. ${e}`.bgRed.white)
     }
}

export default connectDB;