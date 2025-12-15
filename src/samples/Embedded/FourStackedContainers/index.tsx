import './FourStackedContainers.css';
import makeStyles from '@mui/styles/makeStyles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import { useEffect, useState } from 'react';
import { ChangeGoal } from '../../../types/types';

const useStyles = makeStyles(() => ({
  // backgroundImage: `url(${wallpaper})`,

  container: {
    display: 'grid',
    gap: '19px' /* spacing between containers */,
    margin: '10px'
  },

  card: {
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundColor: '#4f84aaff',
    border: '1px solid #e5e7eb',
    borderRadius: 17,
    padding: 16,
    minHeight: 80,
    color: 'white',
    width: '100%'
  },
  card2: {
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundColor: '#4f84aaff',
    border: '1px solid #e5e7eb',
    borderRadius: 17,
    minHeight: 180,
    color: 'white',
    width: '100%'
  },
  embedMainScreen: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  embedBanner: {
    textAlign: 'left',
    width: '100%',
    fontSize: '30px',
    lineHeight: '40px',
    padding: '20px 20px',
    color: 'darkslategray'
  },
  embedHeader: {
    textAlign: 'left',
    width: '100%',
    fontSize: '17px',
    lineHeight: '20px',
    padding: '10px'
  },

  swatchUpper: {
    fontSize: '17px',
    display: 'block'
  },
  swatchLower: {
    fontSize: '10px',
    display: 'block'
  }
}));

// const label = { inputProps: { 'aria-label': 'Dark theme' } };

export default function FourStackedContainers() {
  const [logIssues, setLogIssues] = useState<ChangeGoal[]>([]);
  // const [currentPage, setCurrentPage] = useState(1);
  const [paging, setPaging] = useState({
    pageNumber: 1,
    pageSize: 6
  });
  const [useHome, setUseHome] = useState('Home'); // State variable
  // const [headers, setHeaders] = useState<string[]>([]);

  const classes = useStyles();

  const totalPages = 4;

  const handleNext = () => {
    if (paging.pageNumber < totalPages) {
      setPaging(prev => ({
        pageNumber: prev.pageNumber + 1, // increment pageNumber
        pageSize: prev.pageSize // keep pageSize unchanged
      }));
    }
  };

  const handlePrevious = () => {
    if (paging.pageNumber > 1) {
      setPaging(prev => ({
        pageNumber: prev.pageNumber - 1, // increment pageNumber
        pageSize: prev.pageSize // keep pageSize unchanged
      }));
    }
  };

  useEffect(() => {
    switch (PCore.getEnvironmentInfo().getUseLocale()) {
      case 'nl-NL':
        // setHeaders(['Actie', 'Status Werk', 'Beschrijving', 'Opslaan Datum Tijd', 'Open']);
        setUseHome('Startpagina');
        break;
      case 'fr-FR':
        // setHeaders(['Action', 'Statut Travail', 'Description', "Date Heure d'enregistrement", 'Ouvert']);
        setUseHome('Maison');
        break;
      case 'it-IT':
        // setHeaders(['Azione', 'Stato Lavoro', 'Descrizione', 'Data Ora Salva', 'Apri']);
        setUseHome('Casa');
        break;
      default:
        // setHeaders(['Action', 'pyStatusWork', 'pyDescription', 'pxSaveDateTime', 'Open']);
        setUseHome('Home');
    }

    const dataViewName = 'D_NotResolved';
    const parameters = {};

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
          field: 'pyDescription'
        },
        {
          field: 'pxSaveDateTime'
        },
        {
          field: 'pyLabel'
        }
      ]
    };

    (PCore.getDataPageUtils().getDataAsync(dataViewName, 'root', parameters, paging, query) as Promise<any>)
      .then(response => {
        console.log('DataPageUtils.getDataAsync response', response.data);
        console.log('paging response', paging);

        setLogIssues(response.data);
      })
      .catch(error => {
        throw new Error('Error', error);
      });
  }, [paging]);

  return (
    <>
      <div className={classes.embedMainScreen}>
        <div className={classes.embedBanner}>{useHome}</div>
      </div>

      <div className={classes.container}>
        <div className='card2'>
          <TableContainer component={Paper}>
            <div className={classes.embedHeader}>Tasks</div>
            <Table sx={{ minWidth: 650 }} size='small' aria-label='a dense table'>
              <TableHead />
              <TableBody>
                {logIssues.map(log => (
                  <TableRow key={log.pyID} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell component='th' scope='row'>
                      <span className={classes.swatchUpper}>{log.pyStatusWork}</span>
                      <span className={classes.swatchLower}>{log.pyLabel}</span>
                    </TableCell>
                    <TableCell align='right'>{log.pxSaveDateTime}</TableCell>
                    <TableCell align='right'>{log.pyID}</TableCell>
                    <TableCell align='left'>
                      <Button variant='contained'>Go</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10, marginBottom: 10 }}>
              <Button onClick={handlePrevious} disabled={paging.pageNumber === 1} variant='outlined' style={{ marginRight: 4 }}>
                Previous
              </Button>
              <Button onClick={handleNext} disabled={paging.pageNumber >= totalPages} variant='outlined'>
                Next
              </Button>
            </div>
          </TableContainer>
        </div>
      </div>
    </>
  );
}
