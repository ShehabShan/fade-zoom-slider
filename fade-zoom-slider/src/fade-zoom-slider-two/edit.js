
import { useMemo, useCallback } from 'react';
import { __ } from '@wordpress/i18n';
import { PanelBody, SelectControl } from '@wordpress/components';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';

import './editor.scss';


export default function Edit({ attributes, setAttributes }) {
	const { selectedUsers } = attributes;

	const userOptions = useMemo(
		() =>
			(usersData || []).map((user) => ({
				value: user.username,
				label: user.name,
			})),
		[]
	);


	const handleUserChange = useCallback(
		(selectedUsername) => {
			setAttributes({ selectedUsers: selectedUsername });
		},
		[setAttributes]
	);


const renderUserInfo = () => {
        if (!selectedUsers) {
            return <div className="user-info-placeholder">{__('No user selected. Please use the sidebar.', 'fade-zoom-slider')}</div>;
        }

        const user = usersData.find((u) => u.username === selectedUsers);

        if (!user) return null;

        return (
            <div className="user-profile-card">
                <div className="card-header">
                    <div className="avatar-circle">{user?.name.charAt(0)}</div>
                    <div className="header-text">
                        <h3>{user?.name}</h3>
                        <p className="subtitle">@{user?.username} | {user?.website}</p>
                    </div>
                </div>

                <div className="card-body">
                    <div className="info-column">
                        <h4>{__('Contact Details', 'fade-zoom-slider')}</h4>
                        <p><strong>Email:</strong> {user?.email}</p>
                        <p><strong>Phone:</strong> {user?.phone}</p>
                    </div>
                    <div className="info-column">
                        <h4>{__('Location', 'fade-zoom-slider')}</h4>
                        <p>{user?.address?.street}, {user?.address?.suite}</p>
                        <p>{user?.address?.city}, {user?.address?.zipcode}</p>
                    </div>
                    <div className="info-column">
                        <h4>{__('Company', 'fade-zoom-slider')}</h4>
                        <p><strong>{user?.company?.name}</strong></p>
                        <p className="catchphrase">"{user?.company?.catchPhrase}"</p>
                    </div>
                </div>
            </div>
        );
    };

	return (
		<div {...useBlockProps()}>
			<InspectorControls>
				<PanelBody title={__('User Selection', 'fade-zoom-slider')}>
					<SelectControl
						label={__('Select User', 'fade-zoom-slider')}
						value={selectedUsers}
						options={userOptions}
						onChange={handleUserChange}
					/>
				</PanelBody>
			</InspectorControls>

			<div className="user-info-container">
                {renderUserInfo()}
            </div>
		</div>
	);
}
