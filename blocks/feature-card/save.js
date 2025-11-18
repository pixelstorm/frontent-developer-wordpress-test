/**
 * Save component for Feature Card block
 *
 * TASK 4: Complete the save component
 *
 * Instructions:
 * 1. Import RichText from @wordpress/block-editor
 * 2. Output the saved content with proper structure
 * 3. Use the same HTML structure as edit.js
 * 4. Make sure attributes are properly saved
 */

import { useBlockProps } from '@wordpress/block-editor';
// TODO: Import RichText

export default function Save({ attributes }) {
  const blockProps = useBlockProps.save({
    className: 'feature-card',
  });

  const { title, description, iconUrl } = attributes;

  return (
    <div {...blockProps}>
      <div className="feature-card__inner">

        {/* TODO: Add icon image if iconUrl exists */}
        {iconUrl && (
          <div className="feature-card__icon-wrapper">
            <img src={iconUrl} alt="" className="feature-card__icon" />
          </div>
        )}

        {/* TODO: Use RichText.Content for title */}
        {/*
        <RichText.Content
          tagName="h3"
          className="feature-card__title"
          value={title}
        />
        */}

        <h3 className="feature-card__title">{title}</h3>

        {/* TODO: Output description */}
        {description && (
          <p className="feature-card__description">{description}</p>
        )}
      </div>
    </div>
  );
}
