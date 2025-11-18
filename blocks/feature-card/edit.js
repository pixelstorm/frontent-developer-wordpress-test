/**
 * Edit component for Feature Card block
 *
 * TASK 4: Complete the edit component
 *
 * Instructions:
 * 1. Import necessary WordPress components (RichText, MediaUpload, TextControl)
 * 2. Add RichText for editable title
 * 3. Add MediaUpload for icon/image selection
 * 4. Add TextControl for description
 * 5. Ensure proper attribute binding
 */

import { useBlockProps } from '@wordpress/block-editor';
import { Button } from '@wordpress/components';
// TODO: Import RichText, MediaUpload, MediaUploadCheck, TextControl

export default function Edit({ attributes, setAttributes }) {
  const blockProps = useBlockProps({
    className: 'feature-card',
  });

  const { title, description, iconUrl, iconId } = attributes;

  // TODO: Add handler functions for updating attributes
  // Example:
  // const onChangeTitle = (newTitle) => {
  //   setAttributes({ title: newTitle });
  // };

  return (
    <div {...blockProps}>
      <div className="feature-card__inner">

        {/* TODO: Add MediaUpload component for icon selection */}
        {/*
        <MediaUploadCheck>
          <MediaUpload
            onSelect={(media) => {
              setAttributes({ iconUrl: media.url, iconId: media.id });
            }}
            allowedTypes={['image']}
            value={iconId}
            render={({ open }) => (
              <Button onClick={open} className="feature-card__icon-button">
                {iconUrl ? (
                  <img src={iconUrl} alt="" className="feature-card__icon" />
                ) : (
                  'Select Icon'
                )}
              </Button>
            )}
          />
        </MediaUploadCheck>
        */}

        <div className="feature-card__placeholder-icon">
          📦 Icon placeholder - Add MediaUpload here
        </div>

        {/* TODO: Add RichText component for title */}
        {/*
        <RichText
          tagName="h3"
          className="feature-card__title"
          value={title}
          onChange={onChangeTitle}
          placeholder="Enter feature title..."
        />
        */}

        <h3 className="feature-card__title">{title} (Make this editable with RichText)</h3>

        {/* TODO: Add TextControl for description */}
        {/*
        <TextControl
          label="Description"
          value={description}
          onChange={(newDescription) => setAttributes({ description: newDescription })}
          placeholder="Enter description..."
        />
        */}

        <p className="feature-card__description">{description} (Add TextControl for this)</p>
      </div>
    </div>
  );
}
