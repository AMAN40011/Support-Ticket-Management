import express from "express";
import { CreateTicket, deleteTickets, getAllTickets, getMyTickets, updateTicket, updateTicketStatus, viewTickets } from "../controllers/ticketController.js";
import { UserAuthentication } from "../middlewares/authMiddleware.js";
import { AdminAuthorization } from "../middlewares/adminMiddleware.js";

const router=express.Router();

//User Routes
router.post('/create',UserAuthentication,CreateTicket);
router.get('/my-tickets',UserAuthentication,getMyTickets);
router.get('/:id',UserAuthentication,viewTickets);
router.post('/update/:id',UserAuthentication,updateTicket);
router.delete('/delete/:id',UserAuthentication,deleteTickets);

//Admin Routes
router.get('/admin/all',UserAuthentication,AdminAuthorization,getAllTickets);
router.post('/admin/status/:id',UserAuthentication,AdminAuthorization,updateTicketStatus);

export default router;
