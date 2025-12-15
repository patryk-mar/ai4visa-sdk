import makeStyles from '@mui/styles/makeStyles';

const useStyles = makeStyles(theme => ({
  resolutionPart: {
    display: 'flex',
    flexDirection: 'row'
  },
  resolutionPartAccompanimentLeft: {
    width: '50%',
    alignItems: 'center'
  },
  resolutionPartAccompanimentRight: {
    width: '50%',
    alignItems: 'center',
    textAlign: 'center'
  },
  resolutionPartAccompanimentText: {
    fontSize: '28px',
    lineHeight: '40px',
    padding: '20px 20px',
    color: 'darkslategray'
  },
  pegaPartAccompanimentImage: {
    width: '700px',
    margin: '20px',
    borderRadius: '10px'
  },
  resolutionButton: {
    color: 'white',
    backgroundColor: theme.palette.warning.main,
    fontSize: '25px',
    fontWeight: 'bold',
    borderRadius: '25px',
    border: '0px',
    margin: '20px',
    padding: '10px 30px'
  }
}));

export default function FinishAssignment() {
  const classes = useStyles();

  return (
    <div id='embedded-top-level-resolution'>
      <div className={classes.resolutionPart}>
        <div className={classes.resolutionPartAccompanimentLeft}>
          <div className={classes.resolutionPartAccompanimentText}>
            <b>Thank you!</b>
            <br />
            <br />
            <br />
            Case has been updated.
          </div>
        </div>
        <div className={classes.resolutionPartAccompanimentRight} />
      </div>
    </div>
  );
}
