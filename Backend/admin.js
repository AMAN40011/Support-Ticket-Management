import dotenv from "dotenv";
import bcrypt from "bcrypt";
import {connectDB} from "./config/db.js";
import User from "./models/user.js";

dotenv.config();

const admins = [
    {
        username: "Aman Pal",
        email: "aman@gmail.com",
        password: "123456789",
        role: "admin"
    },
    {
        username: "Priya Singh",
        email: "priya@gmail.com",
        password: "111111111",
        role: "admin"
    },
    {
        username: "Vivek Mishra",
        email: "vivek@gmail.com",
        password: "987654321",
        role: "admin"
    }
];

const adminData = async () => {
    try {
        await connectDB();

        for (const admin of admins) {
            const existingAdmin = await User.findOne({ email: admin.email });

            if (existingAdmin) {
                console.log(`${admin.email} already exists`);
                continue;
            }

            const hashedPassword = await bcrypt.hash(admin.password, 10);

            await User.create({
                username: admin.username,
                email: admin.email,
                password: hashedPassword,
                role: "admin"
            });

            console.log(`${admin.username} created successfully`);
        }

      

    } catch (error) {
        console.log(error.message);
      
    }
};

adminData();