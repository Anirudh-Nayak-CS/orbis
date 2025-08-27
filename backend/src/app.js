import express, { urlencoded } from "express"
import cors from "cors"

app.use(urlencoded({extended:true}));
app.use(express.json());


app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], // Add PATCH to allowed methods
})); 