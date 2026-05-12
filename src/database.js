import mongoose from "mongoose";

export async function connect(){
    try {
        await mongoose.connect('mongodb://localhost/mongodbgraphql');
        console.log('Database connected successfully');
    } catch (error) {
        console.error('Error connecting to database:', error);
    }
}


