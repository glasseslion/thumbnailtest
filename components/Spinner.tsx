import React from 'react';

interface SpinnerProps {
    small?: boolean;
}

export const Spinner: React.FC<SpinnerProps> = ({ small = false }) => {
    const sizeClasses = small ? 'h-5 w-5' : 'h-10 w-10';
    const borderClasses = small ? 'border-2' : 'border-4';

    return (
        <div
            className={`${sizeClasses} ${borderClasses} border-t-red-600 border-gray-200 rounded-full animate-spin`}
            role="status"
        >
            <span className="sr-only">読み込み中...</span>
        </div>
    );
};