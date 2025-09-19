import { Box, Button, TableContainer, TextField, FormGroup, Typography, Card } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Add = () => {
    var [input, setInput] = useState({ Name: '', Age: '', Dept: '', Salary: '' })
    var Nav = useNavigate()
    var Loc = useLocation()
    const Oc = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value })
    }
    var update = false
    if (Loc !== null) {
        update = true
        useEffect(() => {
            setInput({
                ...input,
                Name: Loc.state.Name,
                Age: Loc.state.Age,
                Dept: Loc.state.Dept,
                Salary: Loc.state.Salary
            })
        },[])
    }

    const Ad = () => {
        if (update){
        axios.post(`http://${import.meta.env.VITE_BASE_URL}/add`, input)
            .then((res) => {
                alert(res.data)
                Nav('/view')
            })
        } else {
        axios.put(`http://${import.meta.env.VITE_BASE_URL}/update/${Loc.state._id}`, input)
            .then((res) => {
                alert(res.data)
                Nav('/view')
            })  
        }
    }

    return (
        <Box sx={{ mt: 5 }}>
            <FormGroup sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, mt: 3 }}>
                <Card sx={{ width: 400, padding: 2, boxShadow: 3, borderRadius: 2, background: '#f0f8ff', mt: 3 }}>
                    <Typography align='center' padding={1} variant='h4'>Add an Employee</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                        <TextField sx={{ width: '300px' }} label='Name' margin='dense' name='Name' value={input.Name} onChange={Oc} />
                        <TextField sx={{ width: '300px' }} type='number' label='Age' margin='dense' name='Age' value={input.Age} onChange={Oc} />
                        <TextField sx={{ width: '300px' }} label='Dept' margin='dense' name='Dept' value={input.Dept} onChange={Oc} />
                        <TextField sx={{ width: '300px' }} type='number' label='Salary' margin='dense' name='Salary' value={input.Salary} onChange={Oc} />
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                        <Button type='submit' onClick={Ad} sx={{ background: 'lightblue', color: 'black' }}>{update ? 'Update' : 'Submit'}</Button>
                    </Box>
                </Card>
            </FormGroup>
        </Box>
    )
}

export default Add
