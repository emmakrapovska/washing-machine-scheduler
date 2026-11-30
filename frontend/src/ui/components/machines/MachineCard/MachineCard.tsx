import { Box, Button, Card, CardActions, CardContent, Chip, IconButton, Tooltip, Typography } from '@mui/material';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import DryIcon from '@mui/icons-material/Dry';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PlaceIcon from '@mui/icons-material/Place';
import type { MachineResponse } from '../../../../api/types/machine.ts';
import { machineStatusLabel, machineTypeLabel } from '../../../../utils/labels.ts';

interface MachineCardProps {
    machine: MachineResponse;
    busyNow: boolean;
    upcomingCount: number;
    isAdmin: boolean;
    onBook: () => void;
    onEdit: () => void;
    onDelete: () => void;
}

const MachineCard = ({ machine, busyNow, upcomingCount, isAdmin, onBook, onEdit, onDelete }: MachineCardProps) => {
    const operational = machine.status === 'WORKING';
    const Icon = machine.machineType === 'WASHER' ? LocalLaundryServiceIcon : DryIcon;

    return (
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', opacity: operational ? 1 : 0.7 }}>
            <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                    <Box
                        sx={{
                            width: 44, height: 44, borderRadius: 2,
                            display: 'grid', placeItems: 'center',
                            bgcolor: machine.machineType === 'WASHER' ? 'primary.main' : 'secondary.main',
                            color: 'common.white',
                        }}
                    >
                        <Icon />
                    </Box>
                    <Box>
                        <Typography variant='h6' sx={{ lineHeight: 1.2 }}>{machineTypeLabel[machine.machineType]}</Typography>
                        <Typography variant='caption' color='text.secondary'>#{machine.id}</Typography>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary', mb: 1.5 }}>
                    <PlaceIcon fontSize='small' />
                    <Typography>{machine.location}</Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip
                        label={machineStatusLabel[machine.status]}
                        color={operational ? 'success' : 'error'}
                        size='small'
                    />
                    {operational && (
                        <Chip
                            label={busyNow ? 'Busy now' : 'Free now'}
                            color={busyNow ? 'warning' : 'default'}
                            variant='outlined'
                            size='small'
                        />
                    )}
                    {upcomingCount > 0 && (
                        <Chip label={`${upcomingCount} upcoming`} variant='outlined' size='small' />
                    )}
                </Box>
            </CardContent>

            <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                {isAdmin ? (
                    <Box>
                        <Tooltip title='Edit'>
                            <IconButton onClick={onEdit}><EditIcon /></IconButton>
                        </Tooltip>
                        <Tooltip title='Delete'>
                            <IconButton color='error' onClick={onDelete}><DeleteIcon /></IconButton>
                        </Tooltip>
                    </Box>
                ) : (
                    <Button variant='contained' fullWidth disabled={!operational} onClick={onBook}>
                        {operational ? 'Book a slot' : 'Out of order'}
                    </Button>
                )}
            </CardActions>
        </Card>
    );
};

export default MachineCard;
