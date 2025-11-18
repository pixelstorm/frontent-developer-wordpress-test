<?php
/**
 * The header template
 *
 * @package Frontend_Test
 */
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site">
	<header id="masthead" class="site-header bg-white shadow-md">
		<div class="container mx-auto px-4 py-4">
			<div class="flex justify-between items-center">
				<div class="site-branding">
					<h1 class="text-2xl font-bold">
						<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="text-gray-900 hover:text-blue-600">
							<?php bloginfo( 'name' ); ?>
						</a>
					</h1>
				</div>
			</div>
		</div>
	</header>
