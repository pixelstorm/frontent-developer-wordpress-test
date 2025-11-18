<?php
/**
 * Template Name: Page with Hero Section
 *
 * Template for testing the hero section with ACF fields
 *
 * @package Frontend_Test
 */

get_header();
?>

<main id="primary" class="site-main">

	<?php
	// Display hero section
	get_template_part( 'template-parts/hero-section' );
	?>

	<div class="container mx-auto px-4 py-12">
		<?php
		while ( have_posts() ) :
			the_post();
			?>

			<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
				<div class="entry-content prose max-w-none">
					<?php the_content(); ?>
				</div>
			</article>

			<?php
		endwhile;
		?>
	</div>

</main>

<?php
get_footer();
