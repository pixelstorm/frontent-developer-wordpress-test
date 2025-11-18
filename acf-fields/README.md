# ACF Field Configuration

This directory contains ACF (Advanced Custom Fields) field group configurations needed for the test.

## Installation Instructions

### Method 1: Import via ACF UI (Recommended)

1. In WordPress admin, go to **Custom Fields** (ACF menu)
2. Click **Tools** in the ACF menu
3. Select the **Import Field Groups** tab
4. Click **Choose File** and select `hero-fields.json` from this directory
5. Click **Import JSON**

The field group will now be available and automatically assigned to pages using the "Page with Hero Section" template.

### Method 2: Manual Setup

If you prefer to create the fields manually or the import doesn't work:

**Field Group:** Hero Section Fields

**Location Rule:** Page Template is equal to `template-with-hero.php`

**Fields to create:**

1. **Hero Background Image**
   - Field Name: `hero_background_image`
   - Field Type: Image
   - Return Format: Array
   - Required: No

2. **Hero Heading**
   - Field Name: `hero_heading`
   - Field Type: Text
   - Default Value: "Welcome to Our Site"
   - Required: No

3. **Hero Subheading**
   - Field Name: `hero_subheading`
   - Field Type: Textarea
   - Rows: 3
   - Required: No

4. **CTA Button Text**
   - Field Name: `hero_cta_text`
   - Field Type: Text
   - Default Value: "Learn More"
   - Required: No

5. **CTA Button Link**
   - Field Name: `hero_cta_link`
   - Field Type: URL
   - Required: No

## Testing the Fields

After importing:

1. Create a new **Page** in WordPress
2. Assign the **Page with Hero Section** template to it
3. You should see the "Hero Section Fields" below the content editor
4. Fill in the fields with test content
5. View the page to see your hero section (after completing Task 2)

## Using ACF Fields in Templates

Example of retrieving fields in PHP:

```php
<?php
// Get image
$image = get_field('hero_background_image');
if ($image) {
    $image_url = esc_url($image['url']);
    $image_alt = esc_attr($image['alt']);
}

// Get text fields
$heading = get_field('hero_heading');
$subheading = get_field('hero_subheading');
$cta_text = get_field('hero_cta_text');
$cta_link = get_field('hero_cta_link');

// Always escape output!
echo esc_html($heading);
?>
```

## Troubleshooting

- **Fields not showing:** Make sure you've selected the correct page template
- **Import failed:** Verify you have ACF version 5.0 or higher installed
- **Fields empty:** Make sure to save the page after entering field values
