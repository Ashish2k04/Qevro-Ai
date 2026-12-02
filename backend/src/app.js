import "dotenv/config";
import express from 'express';
import authRouter from './routes/auth.route.js';
import chatRouter from './routes/chats.route.js';
import handleErrors from './middlewares/error.middleware.js';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(cors({
    origin: [
        'http://localhost:5173',
        process.env.FRONTEND_URI || 'https://qevro-ai.vercel.app'
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
}));

app.get('/', (req,res)=>{
    return res.json({
        message: 'Server is running...',
    })
})

app.get('/health', (req,res)=>{
    return res.json({
        message: 'Health Okay!...',
    })
})

/*
@des: Route for all the incoming requests on authRouter
*/
app.use('/api', authRouter);

/*
@des: Route for user to chat with AI 
*/
app.use('/api', chatRouter);

/*
@des: This route belongs to the unknown requests
*/
app.get('*name', (req,res)=>{
    return res.json({
        message: `/${req.params.name[1]} Page not found`,
    })
})

/*
@des: To catch all the errors inside the handleErrors middleware file
*/
app.use(handleErrors);
export default app;
