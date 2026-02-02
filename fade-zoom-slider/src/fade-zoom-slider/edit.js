
import { __ } from '@wordpress/i18n';

import { Button } from '@wordpress/components';


import { useBlockProps, MediaUpload, MediaUploadCheck  } from '@wordpress/block-editor';


import './editor.scss';


export default function Edit({attributes, setAttributes}) {
    const { images } = attributes; 
    const ALLOWED_MEDIA_TYPES = ["image"];

	const removeImage = (index) => {
		const newImages = images.filter((img, i) => i !== index);
		setAttributes({images: newImages});
	} 

    return (
        <div { ...useBlockProps() }>
            <MediaUploadCheck>
                <MediaUpload
                    onSelect={(media) => setAttributes({ images: media })}
                    allowedTypes={ALLOWED_MEDIA_TYPES}
                    multiple
					addToGallery
                    gallery
                    value={images.map((img) => img.id)}
                    render={({ open }) => (
                        <Button variant='primary' onClick={open}>
                            {images.length > 0 ? 'Edit Gallery' : 'Open Media Library'}
                        </Button>
                    )}
                />
            </MediaUploadCheck>

    {images.map((image, index) => (
        <div className='slide' key={image.id} >
            <img
                src={image.url}
                alt={image.alt}
            />
			<Button className='remove-fade-slider-img' isDestructive onClick={() => removeImage(index)}>
				Delete
			</Button>
        </div>
    ))}

       
	    </div>
    );
}
