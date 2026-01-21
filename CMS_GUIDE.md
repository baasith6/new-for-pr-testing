# AIXAU CMS Guide - How to Write Blog Posts

This guide explains how to use the Sanity Studio CMS to create and manage blog posts for the AIXAU website.

## 🚀 Accessing the CMS

1. **Start your development server** (if not already running):
   ```bash
   npm run dev
   ```

2. **Open the Studio**:
   - Navigate to: `http://localhost:3000/studio`
   - You'll be prompted to log in with your Sanity account
   - If you don't have a Sanity account, create one at [sanity.io](https://sanity.io)

3. **First time setup**:
   - Make sure your `.env.local` has the correct `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`
   - The Studio will connect to your Sanity project automatically

---

## 📝 Creating Your First Blog Post

### Step 1: Create Categories (Optional but Recommended)

Before creating posts, you may want to create categories to organize your content:

1. In the Studio sidebar, click **"Category"**
2. Click **"Create new"** button
3. Fill in:
   - **Title**: e.g., "AI Research", "Product Updates", "Technology"
   - **Slug**: Auto-generates from title (you can edit it)
4. Click **"Publish"**

**Example Categories:**
- AI Research
- Product Updates
- Technology
- Company News
- Innovation

### Step 2: Create a Blog Post

1. In the Studio sidebar, click **"Blog Post"**
2. Click **"Create new"** button
3. Fill in the fields:

#### Required Fields:

- **Title** ✨
  - The main headline of your blog post
  - Example: "Introducing AIXAU AI: Next-Generation Autonomous Systems"

- **Slug** ✨
  - URL-friendly version (auto-generated from title)
  - Example: `introducing-aixau-ai-next-generation-autonomous-systems`
  - This becomes: `yourdomain.com/blog/introducing-aixau-ai-next-generation-autonomous-systems`

#### Recommended Fields:

- **Author**
  - Default: "AIXAU Team"
  - You can change this to your name or any author identifier

- **Excerpt**
  - Short summary (2-3 sentences)
  - Appears on the blog listing page
  - Example: "We're excited to announce the launch of AIXAU AI, our flagship platform for building intelligent autonomous systems."

- **Cover Image**
  - Click to upload an image
  - Recommended size: 1200x630px (for social sharing)
  - Supports drag & drop

- **Categories**
  - Click "Add item" to select one or more categories
  - Only shows categories you've already created
  - Tip: Create categories first if you want to use them

- **Published At**
  - Defaults to current date/time
  - You can set a future date to schedule posts
  - Format: YYYY-MM-DD HH:MM

- **Body** (Main Content)
  - Rich text editor with formatting options:
    - **Bold** (Ctrl/Cmd + B)
    - *Italic* (Ctrl/Cmd + I)
    - Headings (H1, H2, H3)
    - Bullet lists
    - Numbered lists
    - Links
    - Blockquotes
  - Just start typing - the editor is intuitive!

#### Optional Fields:

- **SEO** (Search Engine Optimization)
  - **SEO Title**: Custom title for search engines (defaults to post title)
  - **SEO Description**: Custom description for search engines (defaults to excerpt)
  - Only fill these if you want different text than the title/excerpt

### Step 3: Publish Your Post

1. Review all fields
2. Click **"Publish"** button (top right)
3. Your post is now live at: `yourdomain.com/blog/[your-slug]`

---

## ✏️ Editing Existing Posts

1. Go to **"Blog Post"** in the sidebar
2. Click on any post to edit
3. Make your changes
4. Click **"Publish"** to save changes

**Note**: Changes are saved as drafts until you click "Publish"

---

## 🗑️ Deleting Posts

1. Open the post you want to delete
2. Click the **"⋮"** (three dots) menu (top right)
3. Select **"Delete"**
4. Confirm deletion

---

## 💡 Tips & Best Practices

### Writing Great Blog Posts

1. **Start with a compelling title** - Make it clear and interesting
2. **Write a good excerpt** - This is what people see first on the blog listing
3. **Use headings** - Break up long content with H2/H3 headings
4. **Add images** - Visual content makes posts more engaging
5. **Use categories** - Helps readers find related content
6. **Set publish date** - Schedule posts for optimal timing

### Content Ideas for AIXAU

- Product announcements and updates
- Research findings and insights
- Technology deep-dives
- Company milestones
- Industry analysis
- Case studies
- Team spotlights

### Formatting Tips

- Use **bold** for emphasis
- Use *italics* for technical terms or quotes
- Use headings to structure your content:
  ```
  # Main Title (H1 - usually auto-generated)
  ## Section Heading (H2)
  ### Subsection (H3)
  ```
- Use bullet points for lists
- Use blockquotes for important quotes or highlights

---

## 🔍 Previewing Your Content

1. After publishing, visit: `http://localhost:3000/blog`
2. Click on your post to see how it looks
3. The post will appear in the blog listing automatically

---

## 🛠️ Troubleshooting

### Post not showing on the website?

- Make sure you clicked **"Publish"** (not just saved as draft)
- Check that the slug is valid (no special characters)
- Verify `publishedAt` date is set
- Refresh the website page

### Can't see categories in the dropdown?

- Make sure you've created categories first
- Categories must be published to appear in the dropdown

### Images not uploading?

- Check your internet connection
- Try a smaller image file
- Supported formats: JPG, PNG, GIF, WebP

### Studio not loading?

- Check your `.env.local` file has correct Sanity credentials
- Restart the dev server: `npm run dev`
- Clear browser cache

---

## 📚 Additional Resources

- [Sanity Studio Documentation](https://www.sanity.io/docs/studio)
- [Portable Text Guide](https://www.sanity.io/docs/block-content)
- [Sanity Image Handling](https://www.sanity.io/docs/image-urls)

---

## 🎯 Quick Checklist for Each Post

- [ ] Compelling title
- [ ] Clear excerpt (2-3 sentences)
- [ ] Author name set
- [ ] Cover image uploaded
- [ ] Categories selected
- [ ] Publish date set
- [ ] Body content written and formatted
- [ ] SEO fields filled (optional)
- [ ] Post published
- [ ] Previewed on website

---

**Happy blogging! 🚀**

For questions or issues, check the troubleshooting section above or refer to the Sanity documentation.

