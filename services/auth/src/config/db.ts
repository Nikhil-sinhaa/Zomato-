import mongoose from "mongoose";

const connectDB = async()=>{
    const mongoUrl = process.env.MONGO_URL;
    if (!mongoUrl) {
        console.error("Error: MONGO_URL is not defined in .env file");
        return;
    }
    try{
        await mongoose.connect(mongoUrl,{
            dbName:"Zomato_Clone",
        });
        console.log("connected to Mongodb");
    }
    catch(error){
        console.log("Error connecting to Mongodb:", error);
    }
}
export default connectDB;