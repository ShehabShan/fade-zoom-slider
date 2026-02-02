<?php
/**
 * Plugin Name:       Fade Zoom Slider
 * Description:       Example block scaffolded with Create Block tool.
 * Version:           0.1.0
 * Requires at least: 6.8
 * Requires PHP:      7.4
 * Author:            The WordPress Contributors
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       fade-zoom-slider
 *
 * @package Shehabshan
 */

if (!defined('ABSPATH')) {
	exit; // Exit if accessed directly.
}
/**
 * Registers the block(s) metadata from the `blocks-manifest.php` and registers the block type(s)
 * based on the registered block metadata. Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://make.wordpress.org/core/2025/03/13/more-efficient-block-type-registration-in-6-8/
 * @see https://make.wordpress.org/core/2024/10/17/new-block-type-registration-apis-to-improve-performance-in-wordpress-6-7/
 */
function shehabshan_fade_zoom_slider_block_init()
{
	wp_register_block_types_from_metadata_collection(__DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php');

	add_action('admin_enqueue_scripts', 'user_data_scripts');
}
add_action('init', 'shehabshan_fade_zoom_slider_block_init');




function user_data_scripts()
{
	$handle = 'create-block-fade-zoom-slider-two-editor-script';

	$data = get_transient('user-data');

	if (!$data) {

		$response = wp_remote_get('https://jsonplaceholder.typicode.com/users');

		if (is_wp_error($response)) {
			return;
		}

		$body = wp_remote_retrieve_body($response);

		$data = json_decode($body, true);
		if (!is_array($data)) {
			return;
		}

		set_transient('user-data', $data, 6 * HOUR_IN_SECONDS);
	}



	wp_enqueue_script($handle);

	wp_localize_script($handle, 'usersData', $data);

}
