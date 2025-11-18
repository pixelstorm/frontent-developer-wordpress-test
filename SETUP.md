# Test Setup Instructions (For Administrators)

This document is for administrators setting up the test repository. **Do not share this file with test applicants.**

## Initial Repository Setup

### 1. Create a New GitHub Repository

```bash
# Initialize git in this directory
cd /path/to/frontend_development_test
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: WordPress Frontend Developer Test"

# Add your remote repository
git remote add origin <your-repo-url>

# Push to GitHub
git branch -M main
git push -u origin main
```

### 2. Repository Settings

1. **Branch Protection (Optional but Recommended)**
   - Go to Settings > Branches
   - Add rule for `main` branch
   - Require pull request reviews before merging
   - Require status checks to pass

2. **Repository Description**
   - Add description: "WordPress Frontend Developer Technical Assessment"
   - Add topics: `wordpress`, `test`, `interview`, `frontend`, `gutenberg`, `acf`

3. **Issues**
   - Enable Issues for applicants to ask setup questions
   - Create issue templates (optional)

### 3. Pre-built Assets (Optional)

You may want to include pre-built assets so applicants can see the baseline theme working:

```bash
# Install dependencies
npm install

# Build assets
npm run build

# Commit the dist folder (normally ignored, but useful for demo)
git add -f dist/
git add -f blocks/feature-card/*.css
git add -f blocks/feature-card/*.js
git commit -m "Add pre-built assets for baseline demo"
git push
```

**Note:** If you include pre-built assets, applicants should run `npm run build` after their changes.

## Sending to Applicants

### Email Template

```
Subject: WordPress Frontend Developer Test

Hello [Applicant Name],

Thank you for your interest in the Frontend Developer position. As the next step in our hiring process, we'd like you to complete a technical assessment.

Repository: [Your GitHub Repository URL]

Instructions:
1. Fork the repository to your GitHub account
2. Follow the instructions in the README.md
3. Complete all 5 tasks (estimated time: 60 minutes)
4. Submit via Pull Request to your forked repository
5. Send us the link to your PR

Timeline: Please complete within [X] days

Prerequisites:
- WordPress development environment
- Node.js and npm
- ACF Pro or ACF Free plugin

If you have any questions about the setup (not the tasks themselves), feel free to open an issue in the repository.

We look forward to reviewing your work!

Best regards,
[Your Name]
```

## Evaluation Checklist

When reviewing submissions, check:

### Git Skills (10%)
- [ ] Created `feature/frontend-test` branch
- [ ] Minimum 5 meaningful commits
- [ ] Descriptive commit messages
- [ ] Clean commit history

### Task 2: Hero Section (25%)
- [ ] ACF fields properly retrieved
- [ ] All fields displayed (image, heading, subheading, CTA)
- [ ] Proper WordPress escaping used
- [ ] Fallbacks for empty fields
- [ ] Clean, semantic HTML

### Task 3: SCSS & Tailwind (15%)
- [ ] SCSS variables used
- [ ] SCSS nesting implemented
- [ ] Full viewport height hero
- [ ] Dark overlay on background
- [ ] Content centered
- [ ] Tailwind utilities used
- [ ] Responsive design
- [ ] Code compiles without errors

### Task 4: Gutenberg Block (20%)
- [ ] RichText component for title
- [ ] MediaUpload for icon selection
- [ ] TextControl for description
- [ ] Attributes properly bound
- [ ] Edit and Save functions work
- [ ] Block registers and appears in editor
- [ ] Styled appropriately
- [ ] Responsive design

### Task 5: Archive Template (15%)
- [ ] archive.php created
- [ ] content-archive.php created
- [ ] WordPress loop implemented correctly
- [ ] Archive title displayed
- [ ] Post data displayed (thumbnail, title, excerpt, link)
- [ ] Pagination included
- [ ] Grid layout (responsive)
- [ ] Tailwind classes used

### Code Quality (15%)
- [ ] WordPress coding standards followed
- [ ] No console errors
- [ ] Clean, readable code
- [ ] Appropriate comments
- [ ] DRY principles
- [ ] Accessibility considered

### Bonus Points
- [ ] Additional animations or transitions
- [ ] ARIA labels and semantic HTML
- [ ] PHPDoc comments
- [ ] Responsive images
- [ ] Extra features or improvements
- [ ] Error handling

## Scoring Guide

- **90-100%**: Exceptional - All tasks completed perfectly with bonus features
- **80-89%**: Strong - All tasks completed correctly with good code quality
- **70-79%**: Good - Most tasks completed with minor issues
- **60-69%**: Satisfactory - Tasks completed but with notable issues
- **Below 60%**: Needs improvement - Incomplete or significant issues

## Common Issues to Watch For

### Red Flags
- Copy-pasted code without understanding
- Missing escaping (security issue)
- No responsive design
- Single commit with all changes
- Doesn't follow instructions

### Good Signs
- Clean, organized code
- Thoughtful commit messages
- Responsive design
- Accessibility considerations
- Goes beyond requirements
- Good documentation in PR

## After Evaluation

### Feedback Template (Pass)

```
Thank you for completing our WordPress Frontend Developer Test!

We were impressed with:
- [Specific positive feedback]
- [Another positive point]

We'd like to move forward with the next step: [next interview/offer/etc.]

[Next steps...]
```

### Feedback Template (Needs Improvement)

```
Thank you for taking the time to complete our technical assessment.

While we appreciated your effort, we found some areas that need improvement:
- [Specific constructive feedback]
- [Another point]

At this time, we've decided to move forward with other candidates. We encourage you to:
- [Specific learning resources]
- [Suggestions for improvement]

We wish you the best in your job search!
```

## Updating the Test

If you need to update the test:

1. Create changes in a separate branch
2. Test thoroughly
3. Update version in style.css
4. Update README if needed
5. Merge to main
6. Tag release: `git tag v1.1.0`

---

**Remember:** Keep this file confidential and do not include it in the applicant-facing repository.
