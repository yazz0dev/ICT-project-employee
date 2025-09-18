import { Box, Button, TableContainer, TextField,FormGroup,Typography } from '@mui/material'
import React from 'react'

const Add = () => {
    return (
        <Box sx={{mt:5}}>
            <Typography align='center' padding={1} variant='h4'>Add an Employee</Typography>
            <FormGroup>
                <TextField label='Name' margin='dense'/>
                <TextField type='number' label='Age' margin='dense' />
                <TextField label='Dept' margin='dense' />
                <TextField type='number' label='Salary' margin='dense' /> <br />
                <Button sx={{background:'lightblue',color:'black'}}>Submit</Button>
            </FormGroup>
        </Box>
    )
}

export default Add
