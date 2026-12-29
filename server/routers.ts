import { COOKIE_NAME } from "@shared/const";
import { randomUUID } from "crypto";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createAppointment } from "./db";

const appointmentInput = z.object({
  patientName: z.string().trim().min(2).max(160),
  phone: z.string().trim().min(7).max(32),
  email: z.string().trim().email().max(320).optional().or(z.literal("")),
  department: z.string().trim().min(1).max(120),
  doctor: z.string().trim().max(160).optional().or(z.literal("")),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeSlot: z.string().trim().min(1).max(40),
  reason: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  appointments: router({
    create: publicProcedure.input(appointmentInput).mutation(async ({ input }) => {
      const reference = `CB-${randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase()}`;
      await createAppointment({
        reference,
        patientName: input.patientName,
        phone: input.phone,
        email: input.email ? input.email : null,
        department: input.department,
        doctor: input.doctor ? input.doctor : null,
        preferredDate: input.preferredDate,
        timeSlot: input.timeSlot,
        reason: input.reason ? input.reason : null,
      });
      return { reference };
    }),
  }),
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

});

export type AppRouter = typeof appRouter;
