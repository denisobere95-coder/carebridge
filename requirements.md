# Nairobi CareBridge Hospital — Requirements

Source: user's Claude artifact "Hospital Demo Website (HTML)" — Nairobi CareBridge Hospital demo (blue #0b5ed7, teal #14b8a6 palette, sticky nav, services, contact/appointment form). Rebuilt creatively as a premium live site per confirmed blueprint.

## Features (blueprint confirmed)
- Premium responsive homepage, welcoming hero with clear CTAs (Book Appointment, Emergency)
- Services / departments & specialties overview
- Doctor & care-team profiles (names, specialties, summaries)
- Appointment request form: patient name, phone, email, department, preferred doctor, date, time slot, reason — **really works** (saved to database via tRPC, confirmation with reference number). Original artifact note: "Making the form really work"
- Patient testimonials + trust highlights (stats)
- Emergency section with prominent urgent-care guidance and contact
- Contact: address (Nairobi), phone, email, hours, directions prompt (Google Maps link)
- Accessible responsive design (desktop/tablet/mobile)

## Data
- `appointments` table (MySQL via Drizzle): id, reference, patientName, phone, email, department, doctor, preferredDate, timeSlot, reason, status, createdAt
- Public booking mutation; no login required (hospital demo). Admin list not exposed publicly.

## Constraints
- Sample/demo content clearly a demo hospital site; contact details are illustrative (+254 placeholder style numbers).
- No Maps power-up selected — use external Google Maps directions link instead of embedded API.
