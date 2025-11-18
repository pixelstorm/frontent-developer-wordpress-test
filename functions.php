<?php
/**
 * Frontend Developer Test Theme Functions
 *
 * @package Frontend_Test
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Theme setup
 */
function frontend_test_setup() {
	// Add default posts and comments RSS feed links to head.
	add_theme_support( 'automatic-feed-links' );

	// Let WordPress manage the document title.
	add_theme_support( 'title-tag' );

	// Enable support for Post Thumbnails on posts and pages.
	add_theme_support( 'post-thumbnails' );

	// Add custom image sizes
	add_image_size( 'hero-image', 1920, 1080, true );
	add_image_size( 'archive-thumb', 600, 400, true );

	// Switch default core markup to output valid HTML5.
	add_theme_support(
		'html5',
		array(
			'search-form',
			'comment-form',
			'comment-list',
			'gallery',
			'caption',
			'style',
			'script',
		)
	);

	// Add theme support for selective refresh for widgets.
	add_theme_support( 'customize-selective-refresh-widgets' );

	// Add support for editor styles.
	add_theme_support( 'editor-styles' );

	// Add support for responsive embedded content.
	add_theme_support( 'responsive-embeds' );

	// Add support for full and wide align images.
	add_theme_support( 'align-wide' );
}
add_action( 'after_setup_theme', 'frontend_test_setup' );

/**
 * Enqueue scripts and styles
 */
function frontend_test_scripts() {
	// Main stylesheet (compiled from SCSS)
	wp_enqueue_style(
		'frontend-test-style',
		get_template_directory_uri() . '/dist/css/main.css',
		array(),
		filemtime( get_template_directory() . '/dist/css/main.css' )
	);

	// Main JavaScript
	wp_enqueue_script(
		'frontend-test-script',
		get_template_directory_uri() . '/dist/js/main.js',
		array(),
		filemtime( get_template_directory() . '/dist/js/main.js' ),
		true
	);
}
add_action( 'wp_enqueue_scripts', 'frontend_test_scripts' );

/**
 * Enqueue block editor assets
 */
function frontend_test_block_editor_assets() {
	wp_enqueue_style(
		'frontend-test-editor-style',
		get_template_directory_uri() . '/dist/css/editor.css',
		array(),
		filemtime( get_template_directory() . '/dist/css/editor.css' )
	);
}
add_action( 'enqueue_block_editor_assets', 'frontend_test_block_editor_assets' );

/**
 * Register custom Gutenberg blocks
 */
function frontend_test_register_blocks() {
	// Register Feature Card block
	register_block_type( get_template_directory() . '/blocks/feature-card' );
}
add_action( 'init', 'frontend_test_register_blocks' );

/**
 * Add ACF Options Page (if ACF is active)
 */
if ( function_exists( 'acf_add_options_page' ) ) {
	acf_add_options_page(
		array(
			'page_title' => 'Theme Settings',
			'menu_title' => 'Theme Settings',
			'menu_slug'  => 'theme-settings',
			'capability' => 'edit_posts',
			'redirect'   => false,
		)
	);
}

/**
 * Custom excerpt length
 */
function frontend_test_excerpt_length( $length ) {
	return 25;
}
add_filter( 'excerpt_length', 'frontend_test_excerpt_length' );

/**
 * Custom excerpt more
 */
function frontend_test_excerpt_more( $more ) {
	return '...';
}
add_filter( 'excerpt_more', 'frontend_test_excerpt_more' );
