import { makeStyles } from '@mui/styles';
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const useStyles = makeStyles(theme => ({
  // //backgroundImage: 'url("/assets/img/Acer_Wallpaper_03_3840x2400.jpg")',
  // #5C4CA4
  embeddedLeftNav: {
    backgroundColor: theme.palette.info.main,
    color: theme.palette.primary.contrastText
  },
  none: {}
}));

// export default function LeftNav(props: LeftNavProps) {
export default function LeftNav({ lang }) {
  const classes = useStyles();
  // const [useLocale, setUseLocale] = useState(PCore.getEnvironmentInfo().getUseLocale()); // State variable
  const [useHome, setUseHome] = useState('Home'); // State variable
  const [case1, setCase1] = useState('Application Review'); // State variable
  const [case2, setCase2] = useState('Visa Application'); // State variable
  const [create, setCreate] = useState('Create'); // State variable
  const [cases, setCases] = useState('Cases'); // State variable
  const [settings, setSettings] = useState('Settings'); // State variable
  const [insights, setInsights] = useState('Insights'); // State variable
  // const case1 ='Career Change Goal';
  // const case2 ='Skill Development Plan';

  useEffect(() => {
    const locale = lang;

    switch (locale) {
      case 'nl-NL':
        setUseHome('Startpagina');
        setCase1('Toepassingsbeoordeling');
        setCase2('Visumaanvraag');
        setCreate('Creëren');
        setCases('Gevallen');
        setSettings('Instellingen');
        setInsights('Inzichten');
        break;
      case 'fr-FR':
        setUseHome('Maison');
        setCase1('Examen des candidatures');
        setCase2('Demande de visa');
        setCreate('Créer');
        setCases('Cas');
        setSettings('Paramètres');
        setInsights('Connaissances');
        break;
      case 'it-IT':
        setUseHome('Casa');
        setCase1("Revisione dell'applicazione");
        setCase2('Domanda di visto');
        setCreate('Creare');
        setCases('Casi');
        setSettings('Impostazioni');
        setInsights('Approfondimenti');
        break;
      default:
        setUseHome('Home');
        setCase1('Application Review');
        setCase2('Visa Application');
        setCreate('Create');
        setCases('Cases');
        setSettings('Settings');
        setInsights('Insights');
    }
  }, [lang]); // run whenever language changes

  return (
    <div className={classes.none}>
      <Sidebar>
        <Menu>
          <Link to='/' style={{ textDecoration: 'none', display: 'block' }}>
            <MenuItem style={{ color: '#262929ff' }}> {useHome} </MenuItem>
          </Link>
          <SubMenu label={create}>
            <Link to='/log-issue' style={{ textDecoration: 'none', display: 'block' }}>
              <MenuItem style={{ color: '#262929ff' }}>{case1} </MenuItem>
            </Link>
            <Link to='/new-service' style={{ textDecoration: 'none', display: 'block' }}>
              <MenuItem style={{ color: '#262929ff' }}>{case2}</MenuItem>
            </Link>
          </SubMenu>
          <Link to='/insights' style={{ textDecoration: 'none', display: 'block' }}>
            <MenuItem style={{ color: '#262929ff' }}> {insights} </MenuItem>
          </Link>
          <Link to='/all-cases' style={{ textDecoration: 'none', display: 'block' }}>
            <MenuItem style={{ color: '#262929ff' }}>{cases}</MenuItem>
          </Link>
          <Link to='/settings' style={{ textDecoration: 'none', display: 'block' }}>
            <MenuItem style={{ color: '#262929ff' }}> {settings} </MenuItem>
          </Link>
        </Menu>
      </Sidebar>
    </div>
  );
}
