import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { Button, ButtonGroup } from '@mui/material';
import { Link } from 'react-router-dom'

function Navbar() {

    return (
        <AppBar position="static">
            <Container maxWidth="xl">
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
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        Employee app
                    </Typography>
                    <Link to='/'> <Button sx={{ background: 'lightgreen',color:'black', marginLeft:'150px'}}>Home</Button> </Link>
                    <Link to='/add'> <Button sx={{  background: 'lightblue',color:'black',marginLeft:1 }}>Add</Button> </Link>
                    <Link to='/view'>   <Button sx={{  background: 'lightcoral',color:'black', marginLeft:1}}>View</Button>  </Link>
                </Toolbar>
            </Container>
        </AppBar>
    );
}
export default Navbar;
