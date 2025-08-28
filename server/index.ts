import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import { connectDB } from "./config/database";
import { handleDemo } from "./routes/demo";
import { handleContactSubmission, handleGetContacts, handleUpdateContactStatus, handleDeleteContact, handleGetContactStats } from "./routes/contact";
import { handleLogin, handleLogout, handleGetProfile, handleCreateUser, handleGetUsers } from "./routes/auth";
import { handleDebugPing, handleDebugBody, handleDebugLogin } from "./routes/debug";
import { authenticateToken, requireAdmin, requireManager } from "./middleware/auth";

export async function createServer() {
  const app = express();

  // Connect to MongoDB and wait for connection
  try {
    await connectDB();
    console.log('Database connection established');
  } catch (error) {
    console.error('Failed to connect to database:', error);
  }

  // Middleware
  app.use(cors({
    origin: [
      'http://localhost:8080',
      'https://e9607f9b2338404ba3520c8cdae4a176-0e9de512c4b54eea81236a52a.fly.dev',
      process.env.FRONTEND_URL
    ].filter(Boolean),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  }));
  // Request logging middleware (only in development) - BEFORE body parsing
  if (process.env.NODE_ENV !== 'production') {
    app.use((req, res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
      console.log('Headers:', req.headers);
      next();
    });
  }

  app.use(express.json({ limit: '10mb' }));
  app.use(cookieParser());

  // Body logging middleware (only in development) - AFTER body parsing
  if (process.env.NODE_ENV !== 'production') {
    app.use((req, res, next) => {
      if (req.body && Object.keys(req.body).length > 0) {
        console.log('Parsed Body:', req.body);
      }
      next();
    });
  }

  // Trust proxy for correct IP addresses
  app.set('trust proxy', true);

  // Public API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/health", async (_req, res) => {
    try {
      // Check database connection
      const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
      res.json({
        status: 'ok',
        database: dbStatus,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  app.get("/api/demo", handleDemo);

  // Debug endpoints
  app.get("/api/debug/ping", handleDebugPing);
  app.post("/api/debug/body", handleDebugBody);
  app.post("/api/debug/login", handleDebugLogin);

  // Contact form routes (public)
  app.post("/api/contact", handleContactSubmission);

  // Handle preflight requests for authentication routes
  app.options("/api/auth/*", (req, res) => {
    res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    res.header('Access-Control-Allow-Credentials', 'true');
    res.sendStatus(200);
  });

  // Authentication routes
  app.post("/api/auth/login", handleLogin);
  app.post("/api/auth/logout", handleLogout);
  app.get("/api/auth/profile", authenticateToken, handleGetProfile);

  // Protected admin routes
  app.get("/api/contacts", authenticateToken, requireManager, handleGetContacts);
  app.get("/api/contacts/stats", authenticateToken, requireManager, handleGetContactStats);
  app.put("/api/contacts/:id", authenticateToken, requireManager, handleUpdateContactStatus);
  app.delete("/api/contacts/:id", authenticateToken, requireAdmin, handleDeleteContact);

  // User management routes (admin only)
  app.post("/api/users", authenticateToken, requireAdmin, handleCreateUser);
  app.get("/api/users", authenticateToken, requireAdmin, handleGetUsers);

  // Global error handler
  app.use((error: any, req: any, res: any, next: any) => {
    console.error('Global error handler:', error);
    if (res.headersSent) {
      return next(error);
    }
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  });

  // 404 handler for API routes
  app.use('/api/*', (req, res) => {
    res.status(404).json({
      success: false,
      message: 'API endpoint not found'
    });
  });

  return app;
}
