# Portfolio CMS Instructions

## Accessing the Admin Panel

There are three ways to access the Content Management System (CMS):

### Method 1: Admin Link in Footer (Easiest)
Scroll down to the bottom of any page and click the small "Admin" link in the footer.

### Method 2: Direct URL
Navigate directly to the admin panel by adding `#admin` to your URL:
- Development: `http://localhost:5173/#admin`
- Production: `https://yourdomain.com/#admin`

### Method 3: Manual Navigation
Type `#admin` at the end of your current URL in the address bar and press Enter.

## Setting Up Admin Access

Before you can log in to the CMS, you need to create an admin user in Supabase:

### Option 1: Using Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to Authentication → Users
3. Click "Add User"
4. Enter an email and password
5. Click "Create User"

### Option 2: Using Sign Up (if enabled)
If you have sign-up enabled in your Supabase project, you can create a user through the Supabase Auth API.

## CMS Features

Once logged in, you can:

### Projects Management
- **Add New Projects**: Click "Add Project" button
- **Edit Projects**: Click the edit icon on any project
- **Delete Projects**: Click the trash icon (with confirmation)
- **Toggle Featured**: Mark projects as featured to show on homepage
- **Set Display Order**: Control the order projects appear
- **Add Links**: Include demo and GitHub repository URLs
- **Categorize**: Organize projects by category (Full Stack, Frontend, Backend, etc.)

### Blog Management
- **Create Posts**: Write blog posts with Markdown support
- **Auto-generate Slugs**: URLs are automatically created from titles
- **Publish/Unpublish**: Control post visibility with one click
- **Add Tags**: Organize posts with searchable tags
- **Featured Images**: Add header images to posts
- **Schedule Publishing**: Set future publish dates
- **Rich Content**: Use Markdown for formatted text, code blocks, and more

## Markdown Support

Blog posts support full Markdown syntax including:
- Headers (# ## ###)
- Code blocks with syntax highlighting
- Lists
- Links and images
- And more

Example:
```markdown
# Main Heading

Your intro paragraph here.

## Subheading

- Bullet point 1
- Bullet point 2

\`\`\`javascript
const greeting = "Hello World";
console.log(greeting);
\`\`\`
```

## Security

- All content modifications require authentication
- Only authenticated users can access the CMS
- Public users can only view published content
- Row Level Security (RLS) policies protect your data

## Logout

Click the "Logout" button in the top right of the admin dashboard to sign out.
