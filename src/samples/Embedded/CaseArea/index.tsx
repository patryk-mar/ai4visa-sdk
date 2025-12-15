/* eslint-disable @typescript-eslint/no-use-before-define */
import { useEffect, useMemo, useState } from 'react';
import { makeStyles } from '@mui/styles';

import StoreContext from '@pega/react-sdk-components/lib/bridge/Context/StoreContext';
import createPConnectComponent from '@pega/react-sdk-components/lib/bridge/react_pconnect';
import FinishAssignment from '../FinishAssignment';
// import wallpaper from "../Images/Acer_Wallpaper_03_3840x2400.jpg";
// import wallpaper from '\assets\img\Acer_Wallpaper_03_3840x2400.jpg';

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

const useStyles = makeStyles(theme => ({
  embedMainScreen: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  embedBanner: {
    textAlign: 'center',
    width: '100%',
    padding: '20px'
  },
  embedShoppingOptions: {
    display: 'flex',
    justifyContent: 'space-evenly',
    margin: '40px'
  },
  pegaPartInfo: {
    display: 'flex',
    flexDirection: 'row',
    margin: '20px'
  },
  pegaPartPega: {
    width: '50%',
    display: 'flex',
    flexDirection: 'column'
  },
  pegaPartText: {
    paddingLeft: '50px'
  },
  pegaPartAccompaniment: {
    width: '50%',
    marginRight: '10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  pegaPartAccompanimentText: {
    fontSize: '30px',
    lineHeight: '40px',
    padding: '20px 20px',
    color: 'darkslategray'
  },
  pegaPartAccompanimentImage: {
    width: '100%',
    borderRadius: '10px'
  },
  flexContainer: {
    display: 'flex',
    flexDirection: 'row'
  },
  resolutionButton: {
    color: 'white',
    backgroundColor: theme.palette.primary.main,
    fontSize: '25px',
    fontWeight: 'bold',
    borderRadius: '25px',
    border: '0px',
    margin: '20px',
    padding: '10px 30px',
    width: '50%'
  },
  resolutionPartAccompanimentRight: {
    width: '50%',
    alignItems: 'center',
    textAlign: 'center'
  },
  pegaPartImage: {
    width: '400px', // or % if you want responsive
    height: 'auto' // keep aspect ratio
  }
}));

// interface CaseAreaProps {
///  caseType: string;
// }

type CaseAreaProps = {
  caseType: string;
  lang: string | undefined;
  // pConnect: any;
  // getPConnect: any;
};

export default function CaseArea(props: CaseAreaProps) {
  // export default function CaseArea(props) {
  const classes = useStyles();
  const [showPega, setShowPega] = useState(false);
  const [showResolution, setShowResolution] = useState(false);

  // const { getPConnect } = props;
  // const thePConn = props.pConnect.getPConnect();
  // const pconn: typeof PConnect = getPConnect();
  // console.log('Current case id', pconn.getCaseInfo());

  useEffect(() => {
    // Subscribe to the EVENT_CANCEL event to handle the assignment cancellation
    PCore.getPubSubUtils().subscribe(PCore.getConstants().PUB_SUB_EVENTS.EVENT_CANCEL, () => cancelAssignment(), 'cancelAssignment');

    // const locale = PCore.getEnvironmentInfo().getUseLocale();
    // setLangState(props.lang ?? 'en_EN'); // ensure it's always a string

    // Subscribe to the END_OF_ASSIGNMENT_PROCESSING event to handle assignment completion
    PCore.getPubSubUtils().subscribe(
      PCore.getConstants().PUB_SUB_EVENTS.CASE_EVENTS.END_OF_ASSIGNMENT_PROCESSING,
      () => assignmentFinished(),
      'endOfAssignmentProcessing'
    );

    onShopNow();

    return () => {
      // unsubscribe to the events

      PCore.getPubSubUtils().unsubscribe(PCore.getConstants().PUB_SUB_EVENTS.EVENT_CANCEL, 'cancelAssignment');
      PCore.getPubSubUtils().unsubscribe(PCore.getConstants().PUB_SUB_EVENTS.CASE_EVENTS.END_OF_ASSIGNMENT_PROCESSING, 'endOfAssignmentProcessing');
    };
  }, [props.lang]);

  const cancelAssignment = () => {
    setShowResolution(true);
    setShowPega(false);
  };

  const assignmentFinished = () => {
    setShowResolution(true);
    setShowPega(false);
  };

  const openCurrentCase = id => async () => {
    setShowPega(true);
    setShowResolution(false);

    const options: any = {
      pageName: 'pyEmbedAssignment',
      startingFields: {}
    };
    const pyID = `TGB-RESEARCH-WORK ${id}`;
    PCore.getMashupApi().openCase(pyID, PCore.getConstants().APP.APP, options);
  };

  /**
   * Handles the 'Shop Now' event by creating a new case using the mashup API.
   *
   * @param {Event} event - The event object triggered by the 'Shop Now' action.
   */
  const onShopNow = async () => {
    // optionClicked: string
    // const sLevel = optionClicked;
    // const theme = useContext(RootComponent);

    // Update the UI state to show pega container
    setShowPega(true);
    setShowResolution(false);

    // Get the SDK configuration

    // let mashupCaseType = sdkConfig.serverConfig.appMashupCaseType;
    const mashupCaseType = props.caseType;
    // let mashupCaseType = 'TGB-Research-Work-CareerChangeGoal';

    // If mashupCaseType is null or undefined, get the first case type from the environment info
    // if (!mashupCaseType) {
    //  const caseTypes = PCore?.getEnvironmentInfo()?.environmentInfoObject?.pyCaseTypeList;
    //  mashupCaseType = (caseTypes?.[0] as any).pyWorkTypeImplementationClassName;
    // }

    // Create options object with default values
    const options: any = {
      pageName: 'pyEmbedAssignment',
      startingFields: {}
    };

    // If mashupCaseType is 'DIXL-MediaCo-Work-NewService', add Package field to startingFields
    // (mashupCaseType === 'DIXL-MediaCo-Work-NewService') {
    //  options.startingFields.Package = sLevel;
    // }

    // Create a new case using the mashup API
    PCore.getMashupApi()
      .createCase(mashupCaseType, PCore.getConstants().APP.APP, options)
      .then(() => {
        // eslint-disable-next-line no-console
        console.log('createCase rendering is complete');

        // console.log('Current case id', contextAPI);
      });
  };

  return (
    <>
      {showResolution ? (
        <div className={classes.embedMainScreen}>
          <FinishAssignment />
          <button type='button' className={classes.resolutionButton} onClick={openCurrentCase('S-1')}>
            Go back
          </button>
        </div>
      ) : null}

      {showPega ? (
        <div className={classes.pegaPartInfo}>
          <div className={classes.pegaPartPega} id='pega-part-of-page'>
            {/**
            <RootComponent {...props} />
             * */}

            <RootComponent {...props} />

            <br />

            {props.lang === 'fr-FR' && <div className={classes.pegaPartText}> * - champs obligatoires</div>}
            {props.lang === 'nl-NL' && <div className={classes.pegaPartText}> * - verplichte velden</div>}
            {props.lang === 'it-IT' && <div className={classes.pegaPartText}> * - campi obbligatori</div>}
            {props.lang === 'en-EN' && <div className={classes.pegaPartText}> * - required fields</div>}
          </div>
          <div className={classes.pegaPartAccompaniment}>
            {props.lang === 'fr-FR' && <div className={classes.pegaPartAccompanimentText}>Nous devons recueillir quelques informations sur vous</div>}
            {props.lang === 'nl-NL' && <div className={classes.pegaPartAccompanimentText}>We moeten een beetje informatie over u verzamelen</div>}
            {props.lang === 'it-IT' && (
              <div className={classes.pegaPartAccompanimentText}>Abbiamo bisogno di raccogliere alcune informazioni su di te</div>
            )}
            {props.lang === 'en-EN' && <div className={classes.pegaPartAccompanimentText}>We need to gather a little information about you.</div>}

            <div>
              {/** <img src={wallpaper} className={classes.pegaPartAccompanimentImage} />
              <img src='\assets\img\Acer_Wallpaper_04_3840x2400.jpg' className={classes.pegaPartImage}/> */}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
