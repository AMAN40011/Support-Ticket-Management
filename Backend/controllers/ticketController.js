import Ticket from "../models/Ticket.js";

// Create Ticket
export const CreateTicket = async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required"
            });
        }

        if (title.trim().length < 5 || title.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: "Title must contain 5 to 120 characters"
            });
        }

        if (description.trim().length < 10 || description.trim().length > 2000) {
            return res.status(400).json({
                success: false,
                message: "Description must contain 10 to 2000 characters"
            });
        }

        if (priority && !['Low', 'Medium', 'High'].includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority value"
            });
        }

        const ticket = await Ticket.create({
            title,
            description,
            priority,
            createdBy: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Ticket Raised Successfully",
            ticket
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Ticket Creation Failed"
        });
    }
};


// Get My Tickets
export const getMyTickets = async (req, res) => {
    try {

        const id=req.user._id
        
        const tickets = await Ticket.find({
            createdBy: id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "All tickets fetched successfully",
            count: tickets.length,
            tickets
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Tickets Fetching Failed"
        });
    }
};


// View Single Ticket
export const viewTickets = async (req, res) => {
    try {
        const { id } = req.params;

        const ticket = await Ticket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        const isOwner =
            ticket.createdBy.toString() === req.user._id.toString();

        const isAdmin = req.user.role === 'admin';

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to view this ticket"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Ticket fetched successfully",
            ticket
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Ticket Fetching Failed"
        });
    }
};


// Update Ticket
export const updateTicket = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, priority } = req.body;

        const ticket = await Ticket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket Not Found"
            });
        }

        if (ticket.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Access Denied"
            });
        }

        if (ticket.status !== "Open") {
            return res.status(400).json({
                success: false,
                message: "Only Open Tickets Can Be Updated"
            });
        }

        ticket.title = title || ticket.title;
        ticket.description = description || ticket.description;
        ticket.priority = priority || ticket.priority;

        await ticket.save();

        return res.status(200).json({
            success: true,
            message: "Ticket Updated Successfully",
            ticket
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Ticket Updation Failed"
        });
    }
};

// Delete Ticket
export const deleteTickets = async (req, res) => {
    try {
        const { id } = req.params;

        const ticket = await Ticket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        const isOwner =
            ticket.createdBy.toString() === req.user._id.toString();

        if (!isOwner) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete this ticket"
            });
        }

        if (ticket.status !== 'Open' && ticket.status !=='Resolved') {
            return res.status(400).json({
                success: false,
                message: "Only open and resolved tickets can be deleted"
            });
        }

        await Ticket.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Ticket Deleted Successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Ticket Deletion Failed"
        });
    }
};


// Get All Tickets (Admin Only)
export const getAllTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find()
            .populate("createdBy", "username email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "All Tickets Fetched Successfully",
            tickets
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Tickets Fetching Failed"
        });
    }
};


// Update Ticket Status (Admin Only)
export const updateTicketStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["Open", "In Progress", "Resolved"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Ticket Status"
            });
        }

        const ticket = await Ticket.findById(id);

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket Not Found"
            });
        }

        ticket.status = status;

        await ticket.save();

        return res.status(200).json({
            success: true,
            message: "Ticket Status Updated Successfully",
            ticket
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Ticket Status Updation Failed"
        });
    }
};