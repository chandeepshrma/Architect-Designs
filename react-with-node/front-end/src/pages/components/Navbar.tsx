import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // fetch('http://localhost:5500/users')?.catch((err)=>{
  //   alert(err)
  // }).then((users)=>{
  //   console.log(users)
  // })
  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#1a1a1a' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6">Architect Designs</Typography>
        <Box>
          <Button component={Link} to="/" sx={{ color: 'white' }}>Home</Button>
          <Button component={Link} to="/about" sx={{ color: 'white' }}>About</Button>
          <Button component={Link} to="/contact" sx={{ color: 'white' }}>Contact</Button>
                      <Button sx={{ color: 'white' }} variant="contained">Contained</Button>
          
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
