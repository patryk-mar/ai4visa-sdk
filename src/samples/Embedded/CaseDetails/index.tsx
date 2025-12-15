/* eslint-disable @typescript-eslint/no-use-before-define */
import { useEffect, useMemo, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';

import { getSdkConfig, loginIfNecessary } from '@pega/auth/lib/sdk-auth-manager';
import { getSdkComponentMap } from '@pega/react-sdk-components/lib/bridge/helpers/sdk_component_map';
import { compareSdkPCoreVersions } from '@pega/react-sdk-components/lib/components/helpers/versionHelpers';
import { initializeAuthentication } from '.././utils';

import { ChangeGoal } from '../../../types/types';
import useStyles from '../useStyles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';

import localSdkComponentMap from '../../../../sdk-local-component-map';
import StoreContext from '@pega/react-sdk-components/lib/bridge/Context/StoreContext';
import createPConnectComponent from '@pega/react-sdk-components/lib/bridge/react_pconnect';

function RootComponent(props) {
  const PegaConnectObj = createPConnectComponent();
  const thePConnObj = <PegaConnectObj {...props} />;

  // const { getPConnect } = props;
  // const pconn: typeof PConnect = getPConnect();
  // console.log('Current case id', getPConnect().getCaseInfo().getID());

  /**
   * NOTE: For Embedded mode, we add in displayOnlyFA to our React context
   * so it is available to any component that may need it.
   * VRS: Attempted to remove displayOnlyFA but it presently handles various components which
   * SDK does not yet support, so all those need to be fixed up before it can be removed.
   * To be done in a future sprint.
   */
  const contextValue = useMemo(() => {
    return { store: PCore.getStore(), displayOnlyFA: true };
  }, [PCore.getStore()]);

  return <StoreContext.Provider value={contextValue}>{thePConnObj}</StoreContext.Provider>;
}

type CustomFile = File & {
  category: string;
  ID: string;
  pyID: string;
};

type CaseDetailsProps = {
  lang: string | undefined;
};

declare const myLoadMashup: any;

export default function CaseDetails(props: CaseDetailsProps) {
  const { id } = useParams<{ id: string }>();
  const classes = useStyles();
  const [showPega, setShowPega] = useState(false);
  const [logIssues, setLogIssues] = useState<ChangeGoal[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [langState, setLangState] = useState<string | undefined>(undefined);
  const [rootProps, setRootProps] = useState({});
  const [files, setFiles] = useState<CustomFile[]>([]);
  const [responseID, setResponseID] = useState('');
  const [inputKey, setInputKey] = useState(Date.now());

  const inputRef = useRef<HTMLInputElement | null>(null);

  const onUploadProgress = () => {
    // id is the unique ID provided in the file object
    // progressInfo is an object containing the progress of the file that is being uploaded
  };

  const errorHandler = () => {
    return () => {
      /*
    isRequestCancelled - function to determine whether the upload request is cancelled
    file – the file object that was being uploaded
    error - an object containing data related to the error.
    Some of the sample properties of the error object in the event of a network failure are mentioned below:
      code: "ERR_NETWORK"
      message: "Network Error"
   */
      // if (!isRequestCancelled(error)) {
      // your code to handle genuine errors
      // }
    };
  };

  // "fileType": files[0].type,

  const uploadToServer = (pzInsKey: string) => {
    const fileID = responseID;

    const fileToAttach = {
      type: 'File',
      category: 'File',
      attachmentFieldName: files[0].name,
      name: files[0].name,
      ID: fileID
    };

    PCore.getAttachmentUtils()
      .linkAttachmentsToCase(pzInsKey, [fileToAttach], 'File', 'app/primary_1')
      .then(() => {
        setFiles([]);
        setInputKey(Date.now());
      })
      .catch(err => {
        // Error handling
        console.error(err);
      });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, pyID: string) => {
    if (e.target.files) {
      const selectedFiles: CustomFile[] = Array.from(e.target.files).map(file =>
        Object.assign(file, {
          ID: crypto.randomUUID(), // also required
          category: 'File',
          pyID
        })
      );
      setFiles(selectedFiles);
      console.log('Selected files:', selectedFiles[0]);
      // const file = e.target.files[0];
      // console.log(file);

      PCore.getAttachmentUtils()
        .uploadAttachment(selectedFiles[0], onUploadProgress, errorHandler, 'app/primary_1')
        .then((response: any) => {
          console.log('Error uploading', response);

          setResponseID(response.ID);
        })
        .catch(err => {
          // Error handling
          console.log('Error uploading 2', err);
        });
      // console.log(e.target.files[0]);
    }
  };

  const initialize = async ids => {
    try {
      // useState(PCore.getEnvironmentInfo().getUseLocale());
      // setLangState(PCore.getEnvironmentInfo().getUseLocale() ?? "en_EN");

      // setLangState(PCore.getEnvironmentInfo().getUseLocale());
      // Add event listener for when logged in and constellation bootstrap is loaded

      // document.addEventListener('SdkConstellationReady', () => handleSdkConstellationReady(id));
      handleSdkConstellationReady(ids);
      console.log('initialize');

      const { authConfig } = await getSdkConfig();
      initializeAuthentication(authConfig);

      // this function will handle login process, and SdkConstellationReady event will be fired once PCore is ready
      loginIfNecessary({ appName: 'embedded', mainRedirect: false });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Something went wrong while login', error);
    }
  };

  const handleSdkConstellationReady = (ids: string) => {
    // PCore.getEnvironmentInfo().setLocale('nl_NL');
    console.log('handleSdkConstellationReady', ids);
    startMashup(ids);
  };

  const initializeRootContainerProps = renderObj => {
    setLangState(PCore.getEnvironmentInfo().getUseLocale() ?? 'en_EN');
    // setLangState( "fr_FR");
    // const { props } = renderObj;
    setRootProps(renderObj.props);
  };

  const startMashup = (ids: string) => {
    PCore.onPCoreReady(async renderObj => {
      // Check that we're seeing the PCore version we expect

      compareSdkPCoreVersions();

      await getSdkComponentMap(localSdkComponentMap);
      // eslint-disable-next-line no-console
      console.log('SdkComponentMap initialized', ids);

      // Don't call initializeRootContainerProps until SdkComponentMap is fully initialized
      initializeRootContainerProps(renderObj);

      setShowPega(true);
      openCurrentCase(ids);
    });

    myLoadMashup('pega-root', true); // this is defined in bootstrap shell that's been loaded already
  };

  useEffect(() => {
    setLangState(PCore.getEnvironmentInfo().getUseLocale());
    console.log('language case details: ', langState);

    if (id) {
      console.log('start mashup..', id);
      initialize(id);
    }

    switch (PCore.getEnvironmentInfo().getUseLocale()) {
      case 'nl-NL':
        setHeaders(['Actie', 'Status Werk', 'Beschrijving', 'Opslaan Datum Tijd', 'Open', '']);
        break;
      case 'fr-FR':
        setHeaders(['Action', 'Statut Travail', 'Description', "Date Heure d'enregistrement", 'Ouvert', '']);
        break;
      case 'it-IT':
        setHeaders(['Azione', 'Stato Lavoro', 'Descrizione', 'Data Ora Salva', 'Apri', '']);
        break;
      default:
        setHeaders(['Action', 'pyStatusWork', 'pyDescription', 'pxSaveDateTime', 'Open', '']);
    }

    const dataViewName = 'D_NotResolved';
    const parameters = {};
    const paging = {
      pageNumber: 1,
      pageSize: 30
    };
    const query = {
      distinctResultsOnly: true,
      select: [
        { field: 'pyID' },
        { field: 'pzInsKey' },
        { field: 'pyStatusWork' },
        { field: 'pyDescription' },
        { field: 'pxSaveDateTime' },
        { field: 'pyLabel' }
      ]
    };

    (PCore.getDataPageUtils().getDataAsync(dataViewName, 'root', parameters, paging, query) as Promise<any>)
      .then(response => {
        console.log('DataPageUtils.getDataAsync response', response.data);

        setLogIssues(response.data);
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

  const openCurrentCase = async ids => {
    // const caseID = 'TGB-IMMIGRAT-WORK ' + id;
    const caseID = ids;

    const options: any = {
      pageName: 'pyEmbedAssignment',
      startingFields: {}
    };

    PCore.getMashupApi().openCase(caseID, PCore.getConstants().APP.APP, options);
    setShowPega(true);
  };

  const updateCase = (ids: string, saveDT: string, newData: Partial<ChangeGoal>) => {
    setLogIssues(prev => prev.map(item => (item.pzInsKey === ids ? { ...item, ...newData } : item)));

    // const caseID = "TGB-IMMIGRAT-WORK " + id;
    // const caseID = 'OMS4-IMMIGRAT_4-WORK V-5045';

    const caseID = ids;
    const context = 'app/primary_1';

    PCore.getDataApiUtils()
      .getCaseEditLock(caseID, context)
      .then(response => {
        console.log(response.data);
      })
      .catch(error => {
        console.log(error);
      });

    const changeSet = { [caseID]: newData };
    const eTag = formatDate(saveDT);
    console.log(eTag);
    console.log(id);

    PCore.getDataApiUtils()
      .updateCaseEditFieldsData(caseID, changeSet, eTag, context)
      .then(response => {
        console.log('case updated with: ', response);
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
            {id ? <RootComponent {...rootProps} /> : <RootComponent {...props} />}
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
                        updateCase(log.pzInsKey, log.pxSaveDateTime, {
                          pyLabel: 'Approved',
                          pyDescription: 'Approved as of '
                        })
                      }
                    >
                      {log.pyID}
                    </Button>
                  </TableCell>
                  <TableCell align='left'>{log.pyLabel}</TableCell>
                  <TableCell align='left'>{log.pyDescription}</TableCell>
                  <TableCell align='left'>{log.pxSaveDateTime}</TableCell>

                  <TableCell align='left'>
                    <Button variant='contained' onClick={() => openCurrentCase(log.pzInsKey)}>
                      {log.pyID}
                    </Button>
                  </TableCell>

                  <TableCell align='left'>
                    <input key={inputKey} type='file' ref={inputRef} onChange={e => handleFileUpload(e, log.pyID)} />
                  </TableCell>
                  {files.length > 0 && files[0].pyID === log.pyID ? (
                    <TableCell align='left'>
                      <Button variant='contained' onClick={() => uploadToServer(log.pzInsKey)}>
                        Upload
                      </Button>{' '}
                    </TableCell>
                  ) : null}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  );
}
