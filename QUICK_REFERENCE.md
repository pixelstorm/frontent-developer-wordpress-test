# Quick Reference Guide

Quick reference for common commands and code snippets needed during the test.

## Git Commands

```bash
# Create and switch to feature branch
git checkout -b feature/frontend-test

# Check status
git status

# Stage files
git add .

# Commit changes
git commit -m "[Task 2] Add hero section ACF integration"

# Push to remote
git push origin feature/frontend-test

# View commit history
git log --oneline
```

## NPM Commands

```bash
# Install dependencies (first time)
npm install

# Development mode with watch
npm run dev

# Production build
npm run build
```

## ACF Functions Reference

```php
<?php
// Get text field
$field_value = get_field('field_name');

// Get image field (array return format)
$image = get_field('image_field_name');
$image_url = $image['url'];
$image_alt = $image['alt'];

// Get image URL directly
$image_url = get_field('image_field_name')['url'];

// Check if field has value
if (get_field('field_name')) {
    // Field has value
}
?>
```

## WordPress Template Functions

```php
<?php
// Escaping functions
esc_html($string);           // For HTML content
esc_attr($string);           // For HTML attributes
esc_url($url);              // For URLs
wp_kses_post($content);     // For post content (allows safe HTML)

// The Loop
if (have_posts()) :
    while (have_posts()) :
        the_post();

        // Template tags
        the_title();
        the_permalink();
        the_excerpt();
        the_content();
        the_post_thumbnail('thumbnail-size');

    endwhile;
endif;

// Archive functions
the_archive_title();
the_posts_pagination();

// Image functions
wp_get_attachment_image_url($attachment_id, 'thumbnail');
get_the_post_thumbnail_url(get_the_ID(), 'thumbnail');
?>
```

## Gutenberg Block Components

```javascript
// Import statements
import { useBlockProps, RichText, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { Button, TextControl } from '@wordpress/components';

// RichText component
<RichText
    tagName="h2"
    value={attributes.title}
    onChange={(value) => setAttributes({ title: value })}
    placeholder="Enter text..."
/>

// RichText.Content (for save.js)
<RichText.Content
    tagName="h2"
    value={attributes.title}
/>

// MediaUpload component
<MediaUploadCheck>
    <MediaUpload
        onSelect={(media) => setAttributes({
            imageUrl: media.url,
            imageId: media.id
        })}
        allowedTypes={['image']}
        value={attributes.imageId}
        render={({ open }) => (
            <Button onClick={open}>
                {attributes.imageUrl ? (
                    <img src={attributes.imageUrl} alt="" />
                ) : (
                    'Select Image'
                )}
            </Button>
        )}
    />
</MediaUploadCheck>

// TextControl
<TextControl
    label="Description"
    value={attributes.description}
    onChange={(value) => setAttributes({ description: value })}
/>

// Set attributes
setAttributes({ attributeName: value });
```

## Tailwind Classes Reference

```css
/* Layout */
.container { max-width: 1280px; margin: 0 auto; }
.flex { display: flex; }
.grid { display: grid; }

/* Spacing */
.p-4 { padding: 1rem; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.py-4 { padding-top: 1rem; padding-bottom: 1rem; }
.m-4 { margin: 1rem; }
.space-y-4 > * + * { margin-top: 1rem; }

/* Typography */
.text-sm { font-size: 0.875rem; }
.text-base { font-size: 1rem; }
.text-lg { font-size: 1.125rem; }
.text-xl { font-size: 1.25rem; }
.text-2xl { font-size: 1.5rem; }
.font-bold { font-weight: 700; }

/* Colors */
.text-gray-900 { color: #111827; }
.bg-white { background-color: #ffffff; }
.bg-gray-100 { background-color: #f3f4f6; }

/* Responsive */
.sm:text-lg  /* min-width: 640px */
.md:text-xl  /* min-width: 768px */
.lg:text-2xl /* min-width: 1024px */

/* Grid */
.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.md:grid-cols-3 /* 3 columns on medium screens */
```

## SCSS Syntax

```scss
// Variables
$primary-color: #3B82F6;

// Nesting
.hero-section {
    position: relative;

    &__content {
        padding: 2rem;

        &:hover {
            transform: scale(1.05);
        }
    }

    h1 {
        font-size: 3rem;
    }
}

// Using Tailwind in SCSS
.custom-class {
    @apply p-4 bg-white rounded-lg shadow-md;

    // Additional custom styles
    transition: all 0.3s ease;
}

// Mixins
@mixin flex-center {
    display: flex;
    justify-content: center;
    align-items: center;
}

.centered {
    @include flex-center;
}

// Media queries with mixin
@include respond-to('md') {
    font-size: 2rem;
}
```

## File Structure Reference

```
frontend_development_test/
├── style.css                    # Theme header
├── functions.php                # Theme functions
├── index.php                    # Main template
├── header.php                   # Header template
├── footer.php                   # Footer template
├── archive.php                  # [TASK 5] Create this
│
├── template-parts/
│   ├── hero-section.php        # [TASK 2] Complete this
│   └── content-archive.php     # [TASK 5] Create this
│
├── page-templates/
│   └── template-with-hero.php  # Page template for testing
│
├── assets/
│   ├── scss/
│   │   ├── main.scss
│   │   ├── abstracts/
│   │   │   ├── _variables.scss
│   │   │   └── _mixins.scss
│   │   └── components/
│   │       └── _hero.scss      # [TASK 3] Complete this
│   └── js/
│       └── main.js
│
├── blocks/
│   └── feature-card/            # [TASK 4] Complete this
│       ├── block.json
│       ├── edit.js
│       ├── save.js
│       ├── style.scss
│       └── view.js
│
└── acf-fields/
    └── hero-fields.json        # Import this
```

## Debugging Tips

```bash
# Watch for SCSS compilation errors
npm run dev

# Check browser console for JavaScript errors
# Open DevTools: Cmd+Opt+I (Mac) or F12 (Windows)

# Check PHP errors in WordPress
# Add to wp-config.php (for local dev only):
define('WP_DEBUG', true);
define('WP_DEBUG_LOG', true);
define('WP_DEBUG_DISPLAY', false);
```

## Common Issues & Solutions

**Issue:** SCSS not compiling
- **Solution:** Run `npm install` then `npm run build`

**Issue:** ACF fields not showing
- **Solution:** Make sure you've selected the correct page template

**Issue:** Gutenberg block not appearing
- **Solution:** Run `npm run build` and refresh the WordPress admin

**Issue:** Images not displaying
- **Solution:** Check that you're using `esc_url()` and the correct array key

**Issue:** Git branch issues
- **Solution:** Check current branch with `git branch`, switch with `git checkout`

---

Good luck with the test! Remember to commit frequently with meaningful messages.
