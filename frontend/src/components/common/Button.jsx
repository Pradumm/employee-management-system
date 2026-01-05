// src/components/common/Button.jsx

import React from 'react';
import { Button as AntButton, Spin } from 'antd';

const Button = ({
    children,
    type = 'default',
    htmlType = 'button',
    onClick,
    loading = false,
    disabled = false,
    icon,
    danger = false,
    ghost = false,
    size = '',
    block = false,
    className = '',
    loadingText, // 👈 optional
    ...props
}) => {
    return (
        <AntButton
            type={type}
            htmlType={htmlType}
            onClick={onClick}
            disabled={disabled || loading}
            danger={danger}
            ghost={ghost}
            size={size}
            block={block}
            className={className}
            {...props}
        >
            {loading ? (
                <span className="flex items-center justify-center gap-2">
                    <Spin size="small" />
                    {loadingText || 'Please wait'}
                </span>
            ) : (
                <>
                    <span className="flex items-center justify-center">
                        {icon && <span className="mr-1">{icon}</span>}
                        {children}
                    </span>
                </>
            )}
        </AntButton>
    );
};

export default Button;
