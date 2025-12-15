/* eslint-disable @typescript-eslint/no-use-before-define */
import { useEffect, useState } from 'react';
import { CssBaseline, StyledEngineProvider, ThemeProvider } from '@mui/material';
import { getSdkConfig, loginIfNecessary } from '@pega/auth/lib/sdk-auth-manager';

import { getSdkComponentMap } from '@pega/react-sdk-components/lib/bridge/helpers/sdk_component_map';
import { compareSdkPCoreVersions } from '@pega/react-sdk-components/lib/components/helpers/versionHelpers';

import Header from './Header';
import MainScreen from './MainScreen';
import LeftNav from './LeftNav';
import localSdkComponentMap from '../../../sdk-local-component-map';
import { initializeAuthentication } from './utils';
import { theme } from '../../theme';
import { Route, Routes } from 'react-router-dom';
import { makeStyles } from '@mui/styles';
import CaseArea from './CaseArea';
import CaseDetails from './CaseDetails';
import Settings from './Settings';
import Insights from './Insights';

declare const myLoadMashup: any;

const useStyles = makeStyles(() => ({
  flexContainer: {
    display: 'flex',
    flexDirection: 'row'
  }
}));

export default function Embedded() {
  const classes = useStyles();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [rootProps, setRootProps] = useState({});
  // const [caseProps, setCaseProps] = useState({caseType:'DIXL-MediaCo-Work-LogIssue'});
  // const [caseProps, setCaseProps] = useState({});
  // const [lang, setLang] = useState('');
  const [langState, setLangState] = useState<string | undefined>(undefined);
  // const [langState, setLangState] = useState(PCore.getEnvironmentInfo().getUseLocale());

  const case1 = 'OMS4-Immigrat_4-Work-ApplicationReview';
  const case2 = 'OMS4-Immigrat_4-Work-VisaApplication';
  // const case2 = 'TGB-Research-Work-CareerChangeGoal';
  //

  useEffect(() => {
    initialize();
  }, []);

  const initialize = async () => {
    try {
      // useState(PCore.getEnvironmentInfo().getUseLocale());
      // setLangState(PCore.getEnvironmentInfo().getUseLocale() ?? "en_EN");

      // setLangState(PCore.getEnvironmentInfo().getUseLocale());
      // Add event listener for when logged in and constellation bootstrap is loaded
      document.addEventListener('SdkConstellationReady', () => handleSdkConstellationReady());

      const { authConfig } = await getSdkConfig();
      initializeAuthentication(authConfig);

      // this function will handle login process, and SdkConstellationReady event will be fired once PCore is ready
      loginIfNecessary({ appName: 'embedded', mainRedirect: false });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Something went wrong while login', error);
    }
  };

  const initializeRootContainerProps = renderObj => {
    setLangState(PCore.getEnvironmentInfo().getUseLocale() ?? 'en_EN');
    // setLangState( "fr_FR");
    const { props } = renderObj;
    setRootProps(props);
  };

  const startMashup = () => {
    PCore.onPCoreReady(async renderObj => {
      // Check that we're seeing the PCore version we expect

      compareSdkPCoreVersions();

      await getSdkComponentMap(localSdkComponentMap);
      // eslint-disable-next-line no-console
      console.log(`SdkComponentMap initialized`);

      // Don't call initializeRootContainerProps until SdkComponentMap is fully initialized
      initializeRootContainerProps(renderObj);
    });

    myLoadMashup('pega-root', false); // this is defined in bootstrap shell that's been loaded already
  };

  const handleSdkConstellationReady = () => {
    setIsLoggedIn(true);
    // PCore.getEnvironmentInfo().setLocale('nl_NL');
    startMashup();
  };

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {isLoggedIn ? (
          <>
            <Header />
            <div className={classes.flexContainer}>
              <LeftNav lang={langState} />

              <Routes>
                <Route path='/' element={<MainScreen {...rootProps} />} />
                <Route path='log-issue' element={<CaseArea lang={langState} caseType={case1} {...rootProps} />} />
                <Route path='new-service' element={<CaseArea lang={langState} caseType={case2} {...rootProps} />} />
                <Route path='all-cases/' element={<CaseDetails lang={langState} {...rootProps} />} />
                <Route path='all-cases/:id' element={<CaseDetails lang={langState} {...rootProps} />} />
                <Route path='insights' element={<Insights lang={langState} {...rootProps} />} />
                <Route path='settings' element={<Settings onLocaleUpdate={(e: string) => setLangState(e)} lang={langState} />} />
              </Routes>

              {/**
            <MainScreen {...rootProps} />
            * */}
            </div>
          </>
        ) : (
          <div>Loading...</div>
        )}
      </ThemeProvider>
    </StyledEngineProvider>
  );
}
