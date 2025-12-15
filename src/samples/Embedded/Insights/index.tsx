/* eslint-disable @typescript-eslint/no-use-before-define */
import { useEffect, useState } from 'react';
import { ChangeGoal } from '../../../types/types';
import RootComp from '../RootComp';
import useStyles from '../useStyles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';

// const headers = ['Action', 'pyStatusWork', 'pyDescription', 'pxSaveDateTime', 'Open'];

type InsightsProps = {
  lang: string | undefined;
};

export default function Insights(props: InsightsProps) {
  const classes = useStyles();
  const [showPega, setShowPega] = useState(false);
  const [logIssues, setLogIssues] = useState<ChangeGoal[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [langState, setLangState] = useState<string | undefined>(undefined);
  //

  useEffect(() => {
    setLangState(PCore.getEnvironmentInfo().getUseLocale());
    console.log('language case details: ', langState);
    switch (PCore.getEnvironmentInfo().getUseLocale()) {
      case 'nl-NL':
        setHeaders(['Actie', 'Status Werk', 'Beschrijving', 'Opslaan Datum Tijd', 'Open']);
        break;
      case 'fr-FR':
        setHeaders(['Action', 'Statut Travail', 'Description', "Date Heure d'enregistrement", 'Ouvert']);
        break;
      case 'it-IT':
        setHeaders(['Azione', 'Stato Lavoro', 'Descrizione', 'Data Ora Salva', 'Apri']);
        break;
      default:
        setHeaders(['Action', 'pyStatusWork', 'pyDescription', 'pxSaveDateTime', 'Open']);
    }

    // const insightID = "py82755405-7ff5-4038-8761-fb34c7578254";
    const insightID = '6aa2bcf5-ea13-4b29-b193-27f9c53baf28';
    (PCore.getAnalyticsUtils().getInsightByID(insightID) as Promise<any>)
      .then(response => {
        console.log('DataPageUtils.getDataAsync response', response.data);

        // setLogIssues(response.data);
      })
      .catch(error => {
        throw new Error('Error', error);
      });

    PCore.getPubSubUtils().subscribe(PCore.getConstants().PUB_SUB_EVENTS.EVENT_CANCEL, () => cancelAssignment(), 'cancelAssignment');

    PCore.getPubSubUtils().subscribe(
      PCore.getConstants().PUB_SUB_EVENTS.CASE_EVENTS.END_OF_ASSIGNMENT_PROCESSING,
      () => assignmentFinished(),
      'endOfAssignmentProcessing'
    );

    return () => {
      PCore.getPubSubUtils().unsubscribe(PCore.getConstants().PUB_SUB_EVENTS.EVENT_CANCEL, 'cancelAssignment');
      PCore.getPubSubUtils().unsubscribe(PCore.getConstants().PUB_SUB_EVENTS.CASE_EVENTS.END_OF_ASSIGNMENT_PROCESSING, 'endOfAssignmentProcessing');
      // setShowPega(false);
    };
  }, []);

  const cancelAssignment = () => {
    setShowPega(false);
  };

  const assignmentFinished = () => {
    setShowPega(false);
  };

  const openCurrentCase = async id => {
    const caseID = `TGB-IMMIGRAT-WORK ${id}`;
    setShowPega(true);

    const options: any = {
      pageName: 'pyEmbedAssignment',
      startingFields: {}
    };
    PCore.getMashupApi().openCase(caseID, PCore.getConstants().APP.APP, options);
  };

  // const finishAssignmentPromise  = async(id) => {

  //  const caseID = 'TGB-RESEARCH-WORK ' + id;
  //  setShowPega(true);

  //  const options: any = {
  //    pageName: 'pyEmbedAssignment',
  //    jsActionQueryParams:
  //    startingFields: {}
  //  };
  //  PCore.getMashupApi().openCase(caseID, PCore.getConstants().APP.APP, options)
  // }

  const updateCase = (id: string, saveDT: string, newData: Partial<ChangeGoal>) => {
    setLogIssues(prev => prev.map(item => (item.pyID === id ? { ...item, ...newData } : item)));

    const caseID = `TGB-IMMIGRAT-WORK ${id}`;
    const changeSet = { [caseID]: newData };
    const eTag = formatDate(saveDT);
    console.log(eTag);
    const context = 'app/primary_1';
    PCore.getDataApiUtils()
      .updateCaseEditFieldsData(caseID, changeSet, eTag, context)
      .then(response => {
        console.log(response, 'case updated with: updateCaseEditFieldsData');
      })
      .catch(error => {
        console.log(error);
      });
  };

  function formatDate(input: string): string {
    const date = new Date(input);

    const pad = (n: number, width = 2) => n.toString().padStart(width, '0');

    const year = date.getUTCFullYear();
    const month = pad(date.getUTCMonth() + 1);
    const day = pad(date.getUTCDate());

    const hours = pad(date.getUTCHours());
    const minutes = pad(date.getUTCMinutes());
    const seconds = pad(date.getUTCSeconds());
    const milliseconds = pad(date.getUTCMilliseconds(), 3);

    return `${year}${month}${day}T${hours}${minutes}${seconds}.${milliseconds} GMT`;
  }

  return (
    <>
      {showPega ? (
        <div className={classes.embedMainScreen}>
          <div className={classes.pegaPartPega} id='pega-part-of-page'>
            <RootComp {...props} />
          </div>
        </div>
      ) : (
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
                    <Button
                      variant='contained'
                      onClick={() =>
                        updateCase(log.pyID, log.pxSaveDateTime, {
                          pyStatusWork: 'Approved',
                          pyDescription: 'Approved as of '
                        })
                      }
                    >
                      {log.pyID}
                    </Button>
                  </TableCell>
                  <TableCell align='left'>{log.pyStatusWork}</TableCell>
                  <TableCell align='left'>{log.pyDescription}</TableCell>
                  <TableCell align='left'>{log.pxSaveDateTime}</TableCell>
                  <TableCell align='left'>
                    <Button variant='contained' onClick={() => openCurrentCase(log.pyID)}>
                      {log.pyID}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  );
}
