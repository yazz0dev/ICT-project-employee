import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { Button, ButtonGroup } from '@mui/material';
import { Link } from 'react-router-dom'

function Navbar() {

    return (
        <AppBar position="sticky" sx={{background:'yellow'}} >
                <Toolbar disableGutters>
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="#app-bar-with-responsive-menu"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.3rem',
                            color:'black',
                            textDecoration: 'none',
                        }}
                    >
                       &nbsp; Employee app
                    </Typography>
                    <Link to='/'> <Button sx={{ background: 'coral',color:'black', marginLeft:100}}>Home</Button> </Link>
                    <Link to='/add'> <Button sx={{  background: 'lime',color:'black',marginLeft:1 }}>Add</Button> </Link>
                    <Link to='/view'>   <Button sx={{  background: 'lime',color:'black', marginLeft:1}}>View</Button>  </Link>
                </Toolbar>
        </AppBar>
    );
}
export default Navbar;
