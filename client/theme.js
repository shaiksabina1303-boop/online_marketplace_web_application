import { createMuiTheme } from '@material-ui/core/styles'
import { blueGrey, lightGreen } from '@material-ui/core/colors'

const theme = createMuiTheme({
  palette: {
    primary: {
      light: '#4f6d8f',
      main: '#1e3a5f',
      dark: '#10263d',
      contrastText: '#ffffff'
    },
    secondary: {
      light: '#fff4ce',
      main: '#fbbf24',
      dark: '#c27803',
      contrastText: '#000000'
    },
    openTitle: blueGrey['300'],
    protectedTitle: lightGreen['400'],
    type: 'light'
  },
  typography: {
    fontFamily: 'Inter, Roboto, Helvetica, Arial, sans-serif',
    button: {
      textTransform: 'none'
    }
  },
  shape: {
    borderRadius: 12
  }
})

export default theme