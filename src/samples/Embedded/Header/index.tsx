import { Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Autocomplete from '@mui/material/Autocomplete';
import Badge from '@mui/material/Badge';
import MailIcon from '@mui/icons-material/Mail';
import { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChangeGoal } from '../../../types/types';

const useStyles = makeStyles(theme => ({
  // //backgroundImage: 'url("/assets/img/Acer_Wallpaper_03_3840x2400.jpg")',
  // #5C4CA4
  // backgroundColor: theme.palette.primary.main,
  // color: theme.palette.primary.contrastText,

  embeddedHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '74px',
    padding: '0px 20px',
    backgroundColor: theme.palette.info.light,
    color: theme.palette.info.main,
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  },

  embeddedBorder: {
    display: 'flex',
    alignItems: 'center',
    height: '0px',
    padding: '0px 0px',
    backgroundColor: theme.palette.info.light,
    color: theme.palette.info.main,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    content: '',
    borderBottom: '1px solid black',
    transform: 'scaleY(0.5)',
    transformOrigin: '0 0'
  },

  embedTopIcon: {
    width: '40px',
    filter: 'invert(100%)'
  },
  materialsymbolsoutlined2: {}
}));

export default function Header() {
  const [countPega, setCountPega] = useState(0);
  const [newCases, setNewCases] = useState<{ ID: string }[]>([]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [logIssues, setLogIssues] = useState<ChangeGoal[]>([]);

  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const navigate = useNavigate();

  const handleClose = (newCase: any) => {
    setAnchorEl(null);
    navigate(`/all-cases/${newCase}`);
    console.log('handle close');
    // openCurrentCase(newCase);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const notify = (newCase: any) => {
    setNewCases(prev => [...prev, { ID: newCase }]);
    setCountPega(prev => prev + 1);
    console.log(newCases);
  };

  /* const msgString = `{
    "filter": {
      "matcher": "PULSE",
      "criteria": {
        "user": "alex",
        "workId": "EPIC-2021"
      }
    },
    "subscribe": {
      "id": "1214455234_1"
    }
  }`; */

  useEffect(() => {
    // Subscribe
    const subId = PCore.getMessagingServiceManager().subscribe(
      {
        matcher: 'CASE_CREATED',
        criteria: { caseClass: 'OMS4-Immigrat_4-Work-VisaApplication' }
      },
      (message: any) => {
        console.log(message);
        notify(message.message.ID);
      }
    );

    const dataViewName = 'D_LatestVisaApplication';

    const parameters = { CreateOperator: PCore.getEnvironmentInfo().getOperatorName() ?? null };
    // const parameters = {};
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

    // Cleanup (unsubscribe when component unmounts)
    return () => {
      if (subId) {
        PCore.getMessagingServiceManager().unsubscribe(subId);
      }
    };
  }, []);

  const classes = useStyles();

  return (
    <div>
      <div className={classes.embeddedHeader}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
          <Typography variant='h4'>{PCore.getEnvironmentInfo().getApplicationLabel()}</Typography>
          &nbsp;&nbsp;&nbsp;&nbsp;
          <style>
            {`

.material-symbols-outlined {
  font-variation-settings:
  'FILL' 0,
  'wght' 400,
  'GRAD' 0,
  'opsz' 24
}
</style>
<span class="material-symbols-outlined">
home
</span>
        `}
          </style>
          <Typography variant='h6'>{PCore.getEnvironmentInfo().getAccessGroup()}</Typography>
          &nbsp;&nbsp;&nbsp;&nbsp;
          <span className='material-symbols-outlined'>home</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div>
            <Button
              id='demo-positioned-button'
              aria-controls={open ? 'demo-positioned-menu' : undefined}
              aria-haspopup='true'
              aria-expanded={open ? 'true' : undefined}
              onClick={handleClick}
            >
              <Stack spacing={2} direction='row'>
                <Badge badgeContent={countPega} color='secondary'>
                  <MailIcon color='action' />
                </Badge>
              </Stack>
            </Button>
            <Menu
              id='demo-positioned-menu'
              aria-labelledby='demo-positioned-button'
              anchorEl={anchorEl}
              open={open}
              onClose={handleCloseMenu}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'left'
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left'
              }}
            >
              {newCases.map(c => (
                <MenuItem key={c.ID} onClick={() => handleClose(c.ID)}>
                  {c.ID}
                </MenuItem>
              ))}
            </Menu>
          </div>

          <Stack spacing={3} sx={{ width: 300 }}>
            <Autocomplete
              id='free-solo-demo'
              freeSolo
              options={logIssues.map(option => option.pzInsKey)}
              renderInput={params => <TextField {...params} label='Latest' />}
            />
          </Stack>
        </div>
      </div>

      <div className={classes.embeddedBorder} />
    </div>
  );
}
