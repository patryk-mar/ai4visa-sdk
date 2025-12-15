import { createTheme } from '@mui/material';
import { Theme } from '@mui/material/styles';

/**
 * Since makeStyles is now exported from @mui/styles package which does not know about Theme in the core package.
 * you need to augment the DefaultTheme (empty object) in @mui/styles with Theme from the core.
 */
declare module '@mui/styles/defaultTheme' {
  interface DefaultTheme extends Theme {}
}

// eslint-disable-next-line import/prefer-default-export
export const themeDark = createTheme({
  components: {
    MuiTextField: {
      defaultProps: {
        size: 'small'
      },
      styleOverrides: {
        root: {
          width: '100%'
        }
      }
    }
  },
  palette: {
    primary: {
      contrastText: '#fff',
      dark: '#276976ff',
      light: '#264e65ff',
      main: '#10495dff'
    },
    secondary: {
      contrastText: '#fff',
      dark: '#352064ff',
      light: '#441785ff',
      main: '#392f74ff'
    }
  }
});
