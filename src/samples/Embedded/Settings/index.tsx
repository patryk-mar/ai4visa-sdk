import React from 'react';
import './Settings.css';

import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import { useEffect, useState } from 'react';

const label = { inputProps: { 'aria-label': 'Dark theme' } };
const theme = 'Immigrat_4';

// interface SettingsProps {
//  lang: string;
//  onLocaleUpdate: any;
// }

// export default function Settings(props: SettingsProps) {
export default function Settings({ onLocaleUpdate, lang }) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  // const [childValue, setChildValue] = useState<string>('');
  // const [langState, setLangState] = useState<string | undefined>(undefined);

  const [darkTheme, setDarkTheme] = useState(''); // State variable
  const [language, setLanguage] = useState(''); // State variable

  useEffect(() => {
    // setLangState(PCore.getEnvironmentInfo().getUseLocale());
    // setLangState(lang);
    const locale = lang;
    console.log(locale, 'lang state');

    switch (locale) {
      case 'nl-NL':
        setDarkTheme('Donker thema');
        setLanguage('Taal');
        break;
      case 'fr-FR':
        setDarkTheme('Thème sombre');
        setLanguage('Langue');
        break;
      case 'it-IT':
        setDarkTheme('Tema scuro');
        setLanguage('Lingua');
        break;
      default:
        setDarkTheme('Dark Theme');
        setLanguage('Language');
    }
  }, [lang]); // run whenever language changes

  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleTheme = (event: React.MouseEvent<HTMLElement>) => {
    console.log(event.buttons);
    PCore.getEnvironmentInfo().setTheme(theme);
  };

  const handleClose = (locale: string) => {
    setAnchorEl(null);
    PCore.getEnvironmentInfo().setLocale(locale);
    // setLangState(locale);

    onLocaleUpdate(locale); // call parent update

    // const loc = PCore.getEnvironmentInfo().getUseLocale();
    // console.log("locale from PCore:", loc, typeof loc);
    // PCore.getLocaleUtils().setLocaleForRule({"LocaleContent": { "fields" : {"Enter Personal Details": "wwwww",
    //         "Select...": "wwww"}}}, "OMS4-IMMIGRAT_4-WORK-VISAAPPLICATION!VIEW!ENTERPERSONALDETAILS");

    // const theme = PCore.getEnvironmentInfo().getTheme();

    console.log(theme);
  };
  return (
    <div className='container'>
      <div className='card'>
        <Button
          id='demo-positioned-button'
          aria-controls={open ? 'demo-positioned-menu' : undefined}
          aria-haspopup='true'
          aria-expanded={open ? 'true' : undefined}
          onClick={handleTheme}
        >
          {darkTheme}
          <Switch {...label} />
        </Button>
      </div>
      <div className='card'>
        <div>
          <Button
            id='demo-positioned-button'
            aria-controls={open ? 'demo-positioned-menu' : undefined}
            aria-haspopup='true'
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}
          >
            {language}
          </Button>
          <Menu
            id='demo-positioned-menu'
            aria-labelledby='demo-positioned-button'
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'left'
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'left'
            }}
          >
            <MenuItem onClick={() => handleClose('en-EN')}>English</MenuItem>
            <MenuItem onClick={() => handleClose('nl-NL')}>Dutch</MenuItem>
            <MenuItem onClick={() => handleClose('it-IT')}>Italian</MenuItem>
            <MenuItem onClick={() => handleClose('fr-FR')}>French</MenuItem>
          </Menu>
        </div>
      </div>
      <div className='card'>Container 3</div>
      <div className='card'>Container 4</div>
    </div>
  );
}
