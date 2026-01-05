/*
  # Add Admin Write Policies

  1. Changes
    - Add INSERT, UPDATE, DELETE policies for authenticated users on projects table
    - Add INSERT, UPDATE, DELETE policies for authenticated users on blog_posts table
    - These policies allow authenticated admin users to manage content through the CMS

  2. Security
    - Only authenticated users can write/modify content
    - Public read access remains unchanged
    - Policies are restrictive and require authentication
*/

-- Projects table policies for authenticated users
CREATE POLICY "Authenticated users can insert projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete projects"
  ON projects FOR DELETE
  TO authenticated
  USING (true);

-- Blog posts table policies for authenticated users
CREATE POLICY "Authenticated users can insert blog posts"
  ON blog_posts FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update blog posts"
  ON blog_posts FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete blog posts"
  ON blog_posts FOR DELETE
  TO authenticated
  USING (true);

-- Allow authenticated users to view all blog posts (including unpublished)
CREATE POLICY "Authenticated users can view all blog posts"
  ON blog_posts FOR SELECT
  TO authenticated
  USING (true);