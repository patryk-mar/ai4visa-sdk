import { createTheme } from '@mui/material';
import { Theme } from '@mui/material/styles';
// import { defaultThemeProp } from '@pega/cosmos-react-core';
// import styled, { css } from 'styled-components';

/**
 * Since makeStyles is now exported from @mui/styles package which does not know about Theme in the core package.
 * you need to augment the DefaultTheme (empty object) in @mui/styles with Theme from the core.
 */
declare module '@mui/styles/defaultTheme' {
  interface DefaultTheme extends Theme {}
}

// type CosmosTheme = typeof defaultThemeProp.theme; // infer type from the default theme
/*
const StyledContainer = styled.div<{ theme: CosmosTheme }>`
  ${({ theme }) => css`
    background-color: ${theme.base.palette['brand-primary']};
    color: ${theme.base.palette['text-primary']};
  `}
`;
*/

// eslint-disable-next-line import/prefer-default-export
export const theme = createTheme({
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
    secondary: {
      contrastText: '#fff',
      dark: '#276976ff',
      light: '#264e65ff',
      main: '#10495dff'
    },
    primary: {
      contrastText: '#fff',
      dark: '#352064ff',
      light: '#441785ff',
      main: '#5C4CA4'
      // : '#252C32'
    },
    info: {
      main: '#252C32',
      light: '#ffffffff'
    }
  }
});
