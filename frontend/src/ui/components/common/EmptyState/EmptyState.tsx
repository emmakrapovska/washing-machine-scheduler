import { Paper, Typography } from '@mui/material';
import * as React from 'react';

interface EmptyStateProps {
    title: string;
    description?: string;
    action?: React.ReactNode;
}

const EmptyState = ({ title, description, action }: EmptyStateProps) => {
    return (
        <Paper variant='outlined' sx={{ p: 5, textAlign: 'center' }}>
            <Typography variant='h6' gutterBottom>{title}</Typography>
            {description && (
                <Typography color='text.secondary' sx={{ mb: action ? 2 : 0 }}>{description}</Typography>
            )}
            {action}
        </Paper>
    );
};

export default EmptyState;
