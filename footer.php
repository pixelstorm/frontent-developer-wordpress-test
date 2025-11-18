<?php
/**
 * The footer template
 *
 * @package Frontend_Test
 */
?>

	<footer id="colophon" class="site-footer bg-gray-900 text-white mt-12">
		<div class="container mx-auto px-4 py-8">
			<div class="text-center">
				<p>&copy; <?php echo esc_html( date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?>. All rights reserved.</p>
			</div>
		</div>
	</footer>

</div><!-- #page -->

<?php wp_footer(); ?>

</body>
</html>
