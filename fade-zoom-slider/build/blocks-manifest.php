<?php
// This file is generated. Do not modify it manually.
return array(
	'fade-zoom-slider' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'shehabshan/fade-zoom-slider',
		'version' => '0.1.0',
		'title' => 'Fade Zoom Slider',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => true,
			'dimensions' => array(
				'aspectRatio' => true,
				'minHeight' => true
			)
		),
		'attributes' => array(
			'images' => array(
				'type' => 'array',
				'default' => array(
					
				)
			)
		),
		'textdomain' => 'fade-zoom-slider',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	),
	'fade-zoom-slider-two' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/fade-zoom-slider-two',
		'version' => '0.1.0',
		'title' => 'user info',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'selectedUsers' => array(
				'type' => 'string'
			)
		),
		'textdomain' => 'fade-zoom-slider-two',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
