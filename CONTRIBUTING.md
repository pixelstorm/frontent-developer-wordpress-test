# Contributing Guidelines

Thank you for taking our WordPress Frontend Developer Test!

## Submission Process

### 1. Setup
- Fork this repository to your GitHub account
- Clone your fork to your local machine
- Create a new branch: `feature/frontend-test`

### 2. Working on the Test
- Complete all tasks outlined in the README.md
- Make meaningful commits as you work (minimum 5 commits)
- Use descriptive commit messages following the format: `[Task #] Brief description`

### 3. Commit Message Format

Good examples:
```
[Task 2] Add ACF field integration to hero section template
[Task 3] Style hero section with SCSS and Tailwind
[Task 4] Complete Feature Card block edit component
[Task 4] Add MediaUpload functionality to Feature Card
[Task 5] Create archive template with WordPress loop
```

Bad examples:
```
update files
fix
changes
wip
```

### 4. Before Submitting
- [ ] All 5 tasks are completed
- [ ] Code builds successfully with `npm run build`
- [ ] No console errors in the browser
- [ ] Tested in WordPress (created pages/posts to verify functionality)
- [ ] All changes are committed
- [ ] Meaningful commit history with at least 5 commits

### 5. Creating the Pull Request

1. Push your branch to your fork:
```bash
git push origin feature/frontend-test
```

2. Go to your forked repository on GitHub

3. Create a Pull Request from `feature/frontend-test` to `main`

4. In the PR description, include:
   - Brief summary of what you completed
   - Any challenges you faced and how you solved them
   - Estimated time spent on each task
   - Screenshots (if possible) showing:
     - Hero section on a page
     - Feature Card block in the editor
     - Archive page display
   - Any additional notes or improvements you made

### 6. PR Description Template

```markdown
## Summary
Completed all 5 tasks of the WordPress Frontend Developer Test.

## Challenges & Solutions
- **Challenge 1:** Describe any challenge
  - **Solution:** How you solved it

## Time Breakdown
- Task 1 (Git): 5 minutes
- Task 2 (Hero Template): 15 minutes
- Task 3 (SCSS/Tailwind): 15 minutes
- Task 4 (Gutenberg Block): 20 minutes
- Task 5 (Archive Template): 10 minutes
- **Total:** 65 minutes

## Screenshots
[Attach screenshots here]

## Additional Notes
[Any additional information, improvements, or notes]
```

## Code Quality Expectations

### PHP
- Follow WordPress coding standards
- Use proper escaping functions (esc_html, esc_url, esc_attr)
- Add meaningful comments
- Use proper indentation

### JavaScript
- Use modern ES6+ syntax
- Follow React best practices for Gutenberg blocks
- Proper component structure

### CSS/SCSS
- Use meaningful class names (BEM methodology preferred)
- Proper nesting (max 3 levels)
- Mobile-first responsive design
- Effective use of both SCSS and Tailwind

## Questions?

If you encounter setup issues (not related to the test tasks), please:
1. Check the README.md troubleshooting section
2. Open an issue in the original repository (not your fork)

Good luck! We look forward to reviewing your submission.
