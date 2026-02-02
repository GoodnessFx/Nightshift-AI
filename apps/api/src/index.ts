import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { Server } from "socket.io";
import http from "http";
import { z } from "zod";
import crypto from "crypto";

import type {
  ApiResponse,
  ChatMessage,
  AvailabilityQuery,
  AvailabilitySlot,
  AppointmentRequest,
} from "@nightshift/shared";

const PORT = parseInt(process.env.API_PORT || "4000", 10);
const app = express();
app.use(express.json({ limit: "2mb" }));
app.use(cors({ origin: "*" }));
app.use(helmet());
app.use(morgan("tiny"));

type BrandingPayload = {
  theme: { primary: string; secondary: string };
  appName: string;
};

type KbSearchItem = { id: string; title: string; snippet: string };

// Health
app.get("/health", (_req, res) => res.json({ ok: true, status: "healthy" }));

// Branding (stub for white-label)
app.get("/branding", (_req, res) => {
  res.json({
    ok: true,
    data: {
      theme: { primary: "#0ea5e9", secondary: "#111827" },
      appName: "NightShift AI",
    },
  } satisfies ApiResponse<BrandingPayload>);
});

// KB search (stub)
app.get("/kb/search", (req, res) => {
  const q = (req.query.q as string) || "";
  res.json({
    ok: true,
    data: [{ id: "doc1", title: "Botox Pricing", snippet: `Result for "${q}"` }],
  } satisfies ApiResponse<KbSearchItem[]>);
});

// Chat message endpoint (receives user message and streams via socket for demo)
const ChatSchema = z.object({
  conversationId: z.string(),
  content: z.string().min(1),
  language: z.enum(["en", "es"]).optional(),
});
app.post("/chat/message", (req, res) => {
  const parsed = ChatSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "Invalid message" } satisfies ApiResponse<null>);
  }
  const msg: ChatMessage = {
    id: crypto.randomUUID(),
    conversationId: parsed.data.conversationId,
    role: "user",
    content: parsed.data.content,
    language: parsed.data.language || "en",
    createdAtIso: new Date().toISOString(),
  };
  io.emit("chat:user_message", msg);
  // Echo stub assistant reply
  const reply: ChatMessage = {
    id: crypto.randomUUID(),
    conversationId: msg.conversationId,
    role: "assistant",
    content: `Thanks! I can help you book and share pricing.`,
    language: msg.language,
    createdAtIso: new Date().toISOString(),
  };
  io.emit("chat:assistant_message", reply);
  res.json({ ok: true, data: { accepted: true } } satisfies ApiResponse<{ accepted: boolean }>);
});

// Availability
const AvailabilitySchema = z.object({
  tenantId: z.string(),
  locationId: z.string().optional(),
  providerId: z.string().optional(),
  startIso: z.string(),
  endIso: z.string(),
  timezone: z.string().optional(),
});
app.get("/availability", (req, res) => {
  const parsed = AvailabilitySchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "Invalid query" } satisfies ApiResponse<null>);
  }
  const q = parsed.data as AvailabilityQuery;
  // Stub slots
  const data: AvailabilitySlot[] = [
    {
      startIso: q.startIso,
      endIso: q.endIso,
      providerId: q.providerId || "prov-1",
      locationId: q.locationId || "loc-1",
    },
  ];
  res.json({ ok: true, data } satisfies ApiResponse<AvailabilitySlot[]>);
});

// Appointment booking
const AppointmentSchema = z.object({
  tenantId: z.string(),
  clientId: z.string(),
  providerId: z.string().optional(),
  locationId: z.string().optional(),
  startIso: z.string(),
  endIso: z.string(),
  note: z.string().optional(),
});
app.post("/appointments", (req, res) => {
  const parsed = AppointmentSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: "Invalid request" } satisfies ApiResponse<null>);
  }
  const appt: AppointmentRequest = parsed.data;
  // Emit booking event
  io.emit("booking:created", { ...appt, id: crypto.randomUUID() });
  res.json({ ok: true, data: { status: "reserved" } } satisfies ApiResponse<{ status: string }>);
});

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

server.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
