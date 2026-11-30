import { useState } from 'react';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material';
import useStudents from '../../../../hooks/useStudents.ts';
import EmptyState from '../../../components/common/EmptyState/EmptyState.tsx';
import Loading from '../../../components/common/Loading/Loading.tsx';
import PageHeader from '../../../components/common/PageHeader/PageHeader.tsx';

const StudentsPage = () => {
    const { students, loading } = useStudents();
    const [search, setSearch] = useState('');

    const query = search.trim().toLowerCase();
    const visible = students.filter((s) =>
        query === ''
        || s.name.toLowerCase().includes(query)
        || s.email.toLowerCase().includes(query)
        || s.roomNumber.toLowerCase().includes(query)
    );

    if (loading) {
        return <Loading />;
    }

    return (
        <>
            <PageHeader title='Students' subtitle={`${students.length} students in total`} />

            <TextField
                size='small'
                label='Search by name, email or room'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ mb: 3, width: { xs: '100%', sm: 360 }, bgcolor: 'background.paper' }}
            />

            {visible.length === 0 ? (
                <EmptyState title='No students' />
            ) : (
                <TableContainer component={Paper} variant='outlined'>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Name</TableCell>
                                <TableCell>Room</TableCell>
                                <TableCell>Email</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {visible.map((student) => (
                                <TableRow key={student.id} hover>
                                    <TableCell>{student.name}</TableCell>
                                    <TableCell>{student.roomNumber}</TableCell>
                                    <TableCell>{student.email}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </>
    );
};

export default StudentsPage;
