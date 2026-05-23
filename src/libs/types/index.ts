import { Request } from "express";
import { MemberType } from "../enums/member.enum";

// ─── Auth ──────────────────────────────────────────────────────────────────

export interface JwtPayload {
  id: string;
  memberNick: string;
  memberType: MemberType;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

// ─── Pagination ────────────────────────────────────────────────────────────

export interface PaginationInput {
  page: number;
  limit: number;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ─── API Response ──────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  meta?: PaginationMeta;
}
