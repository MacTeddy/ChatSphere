import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import nodemailer from "nodemailer";
import path from "path";
import fs from "fs";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      
      // Configure nodemailer transporter
      const transporter = nodemailer.createTransporter({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: false,
        auth: {
          user: process.env.SMTP_USER || process.env.EMAIL_USER,
          pass: process.env.SMTP_PASS || process.env.EMAIL_PASS,
        },
      });

      // Send email notification
      const mailOptions = {
        from: process.env.SMTP_USER || process.env.EMAIL_USER,
        to: process.env.CONTACT_EMAIL || process.env.SMTP_USER || process.env.EMAIL_USER,
        subject: `Portfolio Contact: ${validatedData.subject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${validatedData.firstName} ${validatedData.lastName}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          <p><strong>Subject:</strong> ${validatedData.subject}</p>
          <p><strong>Message:</strong></p>
          <p>${validatedData.message}</p>
        `,
      };

      await transporter.sendMail(mailOptions);
      
      res.json({ message: "Contact form submitted successfully", contact });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(400).json({ message: "Failed to submit contact form" });
    }
  });

  // CV download endpoint
  app.get("/api/download-cv", (req, res) => {
    const cvPath = path.join(process.cwd(), "server", "public", "cv", "Alex_Thompson_CV.pdf");
    
    if (fs.existsSync(cvPath)) {
      res.download(cvPath, "Alex_Thompson_CV.pdf", (err) => {
        if (err) {
          console.error("CV download error:", err);
          res.status(500).json({ message: "Failed to download CV" });
        }
      });
    } else {
      res.status(404).json({ message: "CV file not found" });
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ message: "Failed to retrieve contacts" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
