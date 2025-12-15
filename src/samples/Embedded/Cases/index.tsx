import { useEffect, useState } from 'react';
import { ChangeGoal } from '../../../types/types';
// import { DataGrid } from '@mui/x-data-grid';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import { Outlet, useParams } from 'react-router-dom';
// import useConstellation from '../hooks/useConstellation';

/* const useStyles = makeStyles(theme => ({
  embeddedHeader: {
    display: 'flex',
    alignItems: 'center',
    height: '64px',
    padding: '0px 20px',
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText
  },
  embedTopIcon: {
    width: '40px',
    filter: 'invert(100%)'
  }
})); */

const headers = ['pyID', 'pyStatusWork', 'pxSaveDateTime'];

export default function Cases() {
  // Cases(props)
  const isPegaReady = true;
  const [logIssues, setLogIssues] = useState<ChangeGoal[]>([]);
  const [file, setFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      console.log(file);
      setFile(e.target.files[0]);
      console.log(e.target.files[0]);
    }
  };

  const { id } = useParams();

  useEffect(() => {
    if (isPegaReady) {
      const dataViewName = 'D_CareerChangeGoalList';
      const parameters = {};
      const paging = {
        pageNumber: 1,
        pageSize: 30
      };
      const query = {
        distinctResultsOnly: true,
        select: [
          {
            field: 'pyID'
          },
          {
            field: 'pyStatusWork'
          },
          {
            field: 'pxSaveDateTime'
          }
        ]
      };

      (PCore.getDataPageUtils().getDataAsync(dataViewName, 'root', parameters, paging, query) as Promise<any>)
        .then(response => {
          console.log('DataPageUtils.getDataAsync response', response);

          setLogIssues(response.data);
        })
        .catch(error => {
          throw new Error('Error', error);
        });
    }
  }, [isPegaReady]);

  return (
    <>
      {!id && (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label='simple table'>
            <TableHead>
              <TableRow>
                {headers.map(header => (
                  <TableCell key={header} align='left'>
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {logIssues.map(log => (
                <TableRow key={log.pyID} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell component='th' scope='row'>
                    <Button variant='contained'>{log.pyID}</Button>
                  </TableCell>
                  <TableCell align='left'>{log.pyStatusWork}</TableCell>
                  <TableCell align='left'>{log.pxSaveDateTime}</TableCell>

                  <TableCell align='left'>
                    <input type='file' onChange={handleChange} />
                    ss
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <Outlet />
    </>
  );
}
