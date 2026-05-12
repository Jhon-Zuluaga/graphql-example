import express from "express";
import { graphqlHTTP } from 'express-graphql';
import  schema  from "./schema"

import { connect } from "./database"


// Inicializamos el servidor con express
const app = express();
connect();

// Ruta devuelve hello world
app.get('/', (req, rest) => {
    rest.json({message: "hello world"})
});

// Ruta para graphql
app.use("/graphql", graphqlHTTP({
    graphiql: true,
    schema: schema,
    context: {
        messageId: 'text'
    }
}));

app.listen(3000, () => console.log("Server is running on port 3000"));