const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");
const Client = require("./models/Client");
const Vendor = require("./models/Vendor");
const Training = require("./models/Training");
const Trainee = require("./models/Trainee");
const Project = require("./models/Project");

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/workflowDB");
    console.log("MongoDB Connected");

    // Clear existing data
    await User.deleteMany({});
    await Client.deleteMany({});
    await Vendor.deleteMany({});
    await Training.deleteMany({});
    await Trainee.deleteMany({});
    await Project.deleteMany({});
    console.log("Cleared existing data");

    // Create Manager User
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("password123", salt);

    const manager = await User.create({
      name: "John Manager",
      email: "manager@abc.com",
      password: hashedPassword,
      role: "manager",
    });
    console.log("Created manager user");

    // Create Clients
    const client1 = await Client.create({
      name: "Tech Corp",
      company: "Tech Corp Inc",
      contact: "+1-555-0101",
      email: "contact@techcorp.com",
      address: "123 Tech Street, Silicon Valley, CA",
      createdBy: manager._id,
    });

    const client2 = await Client.create({
      name: "Business Solutions",
      company: "Business Solutions Ltd",
      contact: "+1-555-0102",
      email: "info@bizsolve.com",
      address: "456 Business Ave, New York, NY",
      createdBy: manager._id,
    });
    console.log("Created clients");

    // Create Client Users
    const clientUser1 = await User.create({
      name: "Jane Client",
      email: "client@techcorp.com",
      password: hashedPassword,
      role: "client",
      clientId: client1._id,
    });

    const clientUser2 = await User.create({
      name: "Bob Client",
      email: "client@bizsolve.com",
      password: hashedPassword,
      role: "client",
      clientId: client2._id,
    });
    console.log("Created client users");

    // Create Vendors
    const vendor1 = await Vendor.create({
      name: "CodeAcademy Pro",
      email: "info@codeacademy.com",
      phone: "+1-555-0201",
      specialization: "Computer Skills",
      address: "789 Learning Lane, Boston, MA",
      rating: 4.5,
    });

    const vendor2 = await Vendor.create({
      name: "Business Training Institute",
      email: "contact@bti.com",
      phone: "+1-555-0202",
      specialization: "Business Skills",
      address: "321 Corporate Blvd, Chicago, IL",
      rating: 4.2,
    });

    const vendor3 = await Vendor.create({
      name: "Logic Masters",
      email: "hello@logicmasters.com",
      phone: "+1-555-0203",
      specialization: "Logic Skills",
      address: "654 Puzzle Plaza, Seattle, WA",
      rating: 4.8,
    });
    console.log("Created vendors");

    // Create Trainings
    const training1 = await Training.create({
      name: "Full Stack Development",
      type: "Computer Skills",
      vendor: vendor1._id,
      payment: "ABC",
      certification: true,
      duration: "3 months",
      cost: 5000,
    });

    const training2 = await Training.create({
      name: "React & Node.js",
      type: "Computer Skills",
      vendor: vendor1._id,
      payment: "Client",
      certification: true,
      duration: "2 months",
      cost: 3000,
    });

    const training3 = await Training.create({
      name: "Business Communication",
      type: "Business Skills",
      vendor: vendor2._id,
      payment: "ABC",
      certification: false,
      duration: "1 month",
      cost: 1500,
    });

    const training4 = await Training.create({
      name: "Problem Solving & Algorithms",
      type: "Logic Skills",
      vendor: vendor3._id,
      payment: "Trainee",
      certification: true,
      duration: "6 weeks",
      cost: 2000,
    });
    console.log("Created trainings");

    // Create Projects
    const project1 = await Project.create({
      name: "E-Commerce Platform Development",
      description: "Build a modern e-commerce platform with React and Node.js",
      type: "onsite",
      client: client1._id,
      trainings: [training1._id, training2._id],
      status: "active",
      createdBy: manager._id,
    });

    const project2 = await Project.create({
      name: "Mobile App Development",
      description: "Develop a cross-platform mobile application",
      type: "offsite",
      client: client2._id,
      trainings: [training1._id],
      status: "draft",
      createdBy: manager._id,
    });
    console.log("Created projects");

    // Update trainings with project references
    await Training.findByIdAndUpdate(training1._id, { project: project1._id });
    await Training.findByIdAndUpdate(training2._id, { project: project1._id });

    // Create Trainees
    const trainee1 = await Trainee.create({
      name: "Alice Johnson",
      email: "alice@example.com",
      phone: "+1-555-0301",
      skills: ["JavaScript", "React", "Node.js"],
      status: "available",
      trainings: [training1._id],
      certifications: ["Full Stack Development Certificate"],
    });

    const trainee2 = await Trainee.create({
      name: "Bob Smith",
      email: "bob@example.com",
      phone: "+1-555-0302",
      skills: ["Python", "Django", "PostgreSQL"],
      status: "in-training",
      trainings: [training2._id],
      certifications: [],
    });

    const trainee3 = await Trainee.create({
      name: "Carol Williams",
      email: "carol@example.com",
      phone: "+1-555-0303",
      skills: ["Java", "Spring Boot", "MySQL"],
      status: "available",
      trainings: [training1._id, training3._id],
      certifications: ["Full Stack Development Certificate"],
    });
    console.log("Created trainees");

    console.log("\n=== Seed Data Created Successfully ===");
    console.log("\nLogin Credentials:");
    console.log("\nManager Account:");
    console.log("Email: manager@abc.com");
    console.log("Password: password123");
    console.log("\nClient Account 1:");
    console.log("Email: client@techcorp.com");
    console.log("Password: password123");
    console.log("\nClient Account 2:");
    console.log("Email: client@bizsolve.com");
    console.log("Password: password123");

    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
