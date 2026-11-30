import { Box, Typography } from '@mui/material';
import * as React from 'react';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
}

const PageHeader = ({ title, subtitle, action }: PageHeaderProps) => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                mb: 3,
            }}
        >
            <Box>
                <Typography variant='h4' sx={{ fontWeight: 700 }}>{title}</Typography>
                {subtitle && <Typography color='text.secondary'>{subtitle}</Typography>}
            </Box>
            {action}
        </Box>
    );
};

export default PageHeader;
