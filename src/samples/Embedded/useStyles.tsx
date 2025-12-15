import { makeStyles } from '@mui/styles';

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
    flexDirection: 'row'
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
}));

export default useStyles;
