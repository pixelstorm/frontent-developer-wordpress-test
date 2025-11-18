<?php
/**
 * The main template file
 *
 * @package Frontend_Test
 */

get_header();
?>

<main id="primary" class="site-main container mx-auto px-4 py-8">

	<?php
	if ( have_posts() ) :

		while ( have_posts() ) :
			the_post();
			?>

			<article id="post-<?php the_ID(); ?>" <?php post_class( 'mb-8' ); ?>>
				<header class="entry-header mb-4">
					<h2 class="text-3xl font-bold">
						<a href="<?php the_permalink(); ?>" class="hover:text-blue-600">
							<?php the_title(); ?>
						</a>
					</h2>
				</header>

				<div class="entry-content prose">
					<?php the_excerpt(); ?>
				</div>

				<a href="<?php the_permalink(); ?>" class="text-blue-600 hover:underline">
					Read More &rarr;
				</a>
			</article>

			<?php
		endwhile;

		the_posts_pagination();

	else :
		?>
		<p class="text-center text-gray-600"><?php esc_html_e( 'No content found', 'frontend-test' ); ?></p>
		<?php
	endif;
	?>

</main>

<?php
get_footer();
