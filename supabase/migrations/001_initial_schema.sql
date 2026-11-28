-- ============================================================================
-- Bagas Flagship Portfolio — Supabase PostgreSQL Schema & Strict RLS Policies
-- Matches PRDPortofolio.md Section 6.2
-- ============================================================================

-- 1. Tabel Projects
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  category TEXT NOT NULL, -- 'web-dev' | 'ui-ux' | 'mobile' | 'graphic-design' | 'motion-3d'
  sub_category TEXT,
  brand_color TEXT,
  thumbnail_url TEXT NOT NULL,
  gallery_urls JSONB DEFAULT '[]'::jsonb,
  tech_stack JSONB DEFAULT '[]'::jsonb,
  highlights JSONB DEFAULT '[]'::jsonb,
  live_url TEXT,
  repo_url TEXT,
  role TEXT,
  year TEXT,
  is_featured BOOLEAN DEFAULT false,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Tabel Certificates & Awards
CREATE TABLE IF NOT EXISTS public.credentials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('certificate', 'award')),
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  issued_date TEXT,
  image_url TEXT NOT NULL,
  credential_url TEXT,
  badge_label TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Tabel Education & Experience
CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('education', 'experience')),
  organization TEXT NOT NULL,
  role_or_major TEXT NOT NULL,
  period TEXT NOT NULL,
  duration_badge TEXT,
  employment_tag TEXT,
  logo_url TEXT,
  cover_image_url TEXT,
  responsibilities JSONB DEFAULT '[]'::jsonb,
  display_order INT DEFAULT 0
);

-- 4. Tabel Gallery Photos (untuk 3D Floating Photo Cluster)
CREATE TABLE IF NOT EXISTS public.gallery_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  caption TEXT,
  image_url TEXT NOT NULL,
  display_order INT DEFAULT 0
);

-- 5. Tabel Live Guestbook Comments
CREATE TABLE IF NOT EXISTS public.portfolio_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL CHECK (char_length(author_name) BETWEEN 2 AND 60),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 2 AND 500),
  avatar_url TEXT,
  is_pinned BOOLEAN DEFAULT false,
  is_approved BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. Tabel Contact Messages
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL CHECK (char_length(sender_name) BETWEEN 2 AND 80),
  sender_email TEXT NOT NULL,
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 5 AND 2000),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Public read projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public read credentials" ON public.credentials FOR SELECT USING (true);
CREATE POLICY "Public read experiences" ON public.experiences FOR SELECT USING (true);
CREATE POLICY "Public read gallery" ON public.gallery_photos FOR SELECT USING (true);
CREATE POLICY "Public read approved comments" ON public.portfolio_comments
  FOR SELECT USING (is_approved = true);

-- Restricted Public Insert Policies (no public UPDATE / DELETE)
CREATE POLICY "Public insert comments" ON public.portfolio_comments
  FOR INSERT WITH CHECK (is_pinned = false AND is_approved = true);
CREATE POLICY "Public insert contact messages" ON public.contact_messages
  FOR INSERT WITH CHECK (true);

-- Storage Bucket for Guestbook Avatars (max 5MB, PNG/JPEG/WebP only)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'comment-avatars',
  'comment-avatars',
  true,
  5242880,
  ARRAY['image/png', 'image/jpeg', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read comment avatars" ON storage.objects
  FOR SELECT USING (bucket_id = 'comment-avatars');

CREATE POLICY "Public upload comment avatars" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'comment-avatars');
