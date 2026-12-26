/*
# Create contact inquiries table

1. New Tables
- `contact_inquiries`
- `id` (uuid, primary key): unique inquiry identifier.
- `full_name` (text): visitor's name.
- `business_name` (text): visitor's business or organisation.
- `email` (text): visitor's reply email.
- `phone` (text): optional phone number.
- `service` (text): service the visitor is interested in.
- `budget` (text): approximate budget range supplied by the visitor.
- `project_description` (text): visitor's project brief.
- `created_at` (timestamptz): time the inquiry was received.
2. Security
- Enable row level security on `contact_inquiries`.
- Allow anonymous and authenticated visitors to submit inquiries only.
- Keep reading, editing, and deleting unavailable to the public client.
- Grant INSERT only to `anon` and `authenticated`.
3. Important notes
- This is a single-tenant public contact intake table and does not store user accounts.
- No client-side read access is granted, so submitted inquiries are not exposed through the website.
*/

CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  business_name text NOT NULL,
  email text NOT NULL,
  phone text,
  service text NOT NULL,
  budget text,
  project_description text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.contact_inquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit inquiries" ON public.contact_inquiries;
CREATE POLICY "Public can submit inquiries"
ON public.contact_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public cannot read inquiries" ON public.contact_inquiries;
CREATE POLICY "Public cannot read inquiries"
ON public.contact_inquiries FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public cannot update inquiries" ON public.contact_inquiries;
CREATE POLICY "Public cannot update inquiries"
ON public.contact_inquiries FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete inquiries" ON public.contact_inquiries;
CREATE POLICY "Public cannot delete inquiries"
ON public.contact_inquiries FOR DELETE
TO anon, authenticated
USING (false);