import { useContext } from 'react';
import SnackbarContext from '../contexts/snackbarContext.ts';

const useSnackbar = () => useContext(SnackbarContext);

export default useSnackbar;