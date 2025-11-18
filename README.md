# WordPress Frontend Developer Test

**Estimated Time:** 60 minutes

## Overview
This test evaluates your skills in WordPress theme development, including Git workflow, templating, SCSS, Tailwind CSS, Advanced Custom Fields (ACF), and Gutenberg block development.

## Prerequisites
- Local WordPress development environment (Local, MAMP, Docker, etc.)
- Node.js and npm installed
- Git installed
- ACF Pro plugin installed (or ACF free version)

## Getting Started

### 1. Fork and Clone
1. Fork this repository to your GitHub account
2. Clone your forked repository to your local machine
3. Create a new branch called `feature/frontend-test` for your work

```bash
git clone <your-fork-url>
cd frontend_development_test
git checkout -b feature/frontend-test
```

### 2. Installation
1. Move this theme folder to your WordPress `wp-content/themes/` directory
2. Install dependencies:
```bash
npm install
```
3. Activate the theme in WordPress admin
4. Import the ACF field groups (see `acf-fields/` directory)

### 3. Build Process
```bash
npm run dev    # Development mode with watch
npm run build  # Production build
```

---

## Test Tasks

### Task 1: Git Workflow (5 minutes)
**Objective:** Demonstrate proper Git practices

- [ ] Ensure you're working on the `feature/frontend-test` branch
- [ ] Make meaningful commits after completing each task (minimum 5 commits total)
- [ ] Use descriptive commit messages following the format: `[Task #] Brief description`

**Example:** `[Task 2] Add hero section template with ACF fields`

---

### Task 2: WordPress Template - Hero Section (15 minutes)
**Objective:** Create a custom template with ACF integration

**Requirements:**
1. Open `template-parts/hero-section.php`
2. Create a hero section that displays:
   - Background image from ACF field `hero_background_image`
   - Heading from ACF field `hero_heading`
   - Subheading from ACF field `hero_subheading`
   - CTA button with text from `hero_cta_text` and link from `hero_cta_link`
3. Use proper WordPress escaping functions
4. Add appropriate CSS classes for styling (you'll style this in Task 3)

**ACF Fields Available:**
- `hero_background_image` (Image)
- `hero_heading` (Text)
- `hero_subheading` (Textarea)
- `hero_cta_text` (Text)
- `hero_cta_link` (URL)

---

### Task 3: SCSS & Tailwind Styling (15 minutes)
**Objective:** Style the hero section using both SCSS and Tailwind

**Requirements:**
1. In `assets/scss/components/_hero.scss`:
   - Create a `.hero-section` class with custom SCSS
   - Use SCSS variables from `assets/scss/abstracts/_variables.scss`
   - Use SCSS nesting for child elements
   - Make the hero section full viewport height
   - Center the content vertically and horizontally
   - Add a dark overlay on the background image (use SCSS)

2. In your template file from Task 2:
   - Add Tailwind utility classes for responsive typography
   - Use Tailwind spacing utilities
   - Make the layout responsive (mobile-first approach)

3. Ensure your SCSS compiles correctly with `npm run build`

---

### Task 4: Custom Gutenberg Block (15 minutes)
**Objective:** Complete the custom "Feature Card" block

**Requirements:**
1. Open `blocks/feature-card/block.json` - review the block configuration
2. Edit `blocks/feature-card/edit.js`:
   - Add RichText component for editable title
   - Add MediaUpload component for icon/image selection
   - Add TextControl for description
   - Implement proper attribute binding

3. Edit `blocks/feature-card/save.js`:
   - Output the saved content with proper structure
   - Use the same HTML structure as edit.js

4. Edit `blocks/feature-card/style.scss`:
   - Style the feature card
   - Use Tailwind's @apply directive to blend SCSS and Tailwind
   - Make it responsive
   - Add hover effects

**Block should display:**
- Icon/Image at the top
- Title (editable rich text)
- Description (plain text)
- Clean, modern design

---

### Task 5: WordPress Template Hierarchy (10 minutes)
**Objective:** Create a custom archive template

**Requirements:**
1. Create `archive.php` in the theme root
2. The template should:
   - Display the archive title using `the_archive_title()`
   - Loop through posts with proper WordPress loop
   - Display post thumbnail, title, excerpt, and "Read More" link
   - Use `template-parts/content-archive.php` for post display
   - Include pagination using `the_posts_pagination()`

3. Create `template-parts/content-archive.php`:
   - Create the markup for individual archive post items
   - Use appropriate Tailwind classes for a card layout
   - Ensure it's responsive (grid layout: 1 column mobile, 2 tablet, 3 desktop)

---

## Submission Guidelines

### Before Submitting:
1. Test your work in WordPress:
   - Create a page using your archive template
   - Add the Feature Card block in Gutenberg editor
   - Add ACF fields to a page and verify the hero section displays correctly

2. Ensure all builds are successful:
```bash
npm run build
```

3. Commit all your changes:
```bash
git add .
git commit -m "[Final] Complete all test tasks"
git push origin feature/frontend-test
```

4. Create a Pull Request:
   - Go to your forked repository on GitHub
   - Create a PR from `feature/frontend-test` to `main`
   - In the PR description, add:
     - Brief summary of what you completed
     - Any challenges you faced
     - Estimated time spent
     - Screenshots (if possible)

---

## Evaluation Criteria

### Git Skills (10%)
- Proper branching
- Meaningful commit messages
- Clean commit history

### WordPress Templating (25%)
- Correct use of WordPress functions
- Proper escaping and sanitization
- Template hierarchy understanding
- The Loop implementation

### SCSS (15%)
- Proper use of variables, nesting, and mixins
- Code organization
- Following BEM or similar methodology

### Tailwind CSS (15%)
- Effective use of utility classes
- Responsive design implementation
- Understanding of Tailwind configuration

### ACF Integration (15%)
- Correct field retrieval
- Proper handling of different field types
- Fallbacks for empty fields

### Gutenberg Block (20%)
- Functional block with editable attributes
- Proper use of WordPress components
- Save and edit functions work correctly
- Clean, reusable code

---

## Bonus Points
- Add loading states or animations
- Implement accessibility best practices (ARIA labels, semantic HTML)
- Add PHPDoc comments to functions
- Responsive images using WordPress image sizes
- Use of WordPress coding standards

---

## Questions?
If you encounter any issues with the test setup (not the tasks themselves), please open an issue in the original repository.

---

## Time Management Tip
- Task 1: 5 minutes
- Task 2: 15 minutes
- Task 3: 15 minutes
- Task 4: 15 minutes
- Task 5: 10 minutes

Good luck! We're excited to see your work.
