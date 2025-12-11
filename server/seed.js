import mongoose from "mongoose";
import "dotenv/config";
import Car from "./models/Car.js";
import User from "./models/User.js";
import bcrypt from "bcrypt";

const cars = [
    {
        brand: "Toyota",
        model: "Camry",
        image: "https://hips.hearstapps.com/hmg-prod/images/2025-toyota-camry-xse-awd-123-66993cc94cc40.jpg?crop=0.676xw:0.506xh;0.101xw,0.399xh&resize=1200:*",
        year: 2022,
        category: "Sedan",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        pricePerDay: 50,
        location: "New York",
        description: "Reliable and comfortable sedan for city driving.",
        isAvaliable: true
    },
    {
        brand: "Honda",
        model: "CR-V",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPejzO2Y84BWm3nueYdwtzUfRt6tnLirmsEg&s",
        year: 2023,
        category: "SUV",
        seating_capacity: 5,
        fuel_type: "Hybrid",
        transmission: "Automatic",
        pricePerDay: 70,
        location: "Los Angeles",
        description: "Spacious SUV perfect for family trips.",
        isAvaliable: true
    },

    {
        brand: "BMW",
        model: "X5",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE54WGtAMrASyJ7zkYa2kvEw7fAFWfG6hpYA&s",
        year: 2022,
        category: "SUV",
        seating_capacity: 5,
        fuel_type: "Diesel",
        transmission: "Automatic",
        pricePerDay: 150,
        location: "Chicago",
        description: "Luxury SUV with premium interior and smooth ride.",
        isAvaliable: true
    },
    {
        brand: "Mercedes-Benz",
        model: "C-Class",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI82YwhJavo9WUg_b0SdwkFdBAYegnAr2v6A&s",
        year: 2023,
        category: "Sedan",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        pricePerDay: 110,
        location: "Houston",
        description: "Elegant and sophisticated sedan for business travel.",
        isAvaliable: true
    },
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database Connected");

        // 1. Find or Create Owner
        let owner = await User.findOne({ role: "owner" });

        if (!owner) {
            console.log("No owner found. Creating default owner...");
            const hashedPassword = await bcrypt.hash("password123", 10);
            owner = await User.create({
                name: "Default Owner",
                email: "owner@example.com",
                password: hashedPassword,
                role: "owner",
                image: "https://placehold.co/400x400?text=Owner"
            });
            console.log("Default owner created: owner@example.com / password123");
        } else {
            console.log(`Using existing owner: ${owner.email}`);
        }

        // 2. Clear existing cars (Optional - commented out to append by default)
        // await Car.deleteMany({});
        // console.log("Cleared existing cars");

        // 3. Insert Cars
        const carsWithOwner = cars.map(car => ({
            ...car,
            owner: owner._id
        }));

        await Car.insertMany(carsWithOwner);
        console.log(`Successfully added ${cars.length} cars to the database.`);

        process.exit(0);
    } catch (error) {
        console.error("Seeding Failed:", error);
        process.exit(1);
    }
};

seedDatabase();
