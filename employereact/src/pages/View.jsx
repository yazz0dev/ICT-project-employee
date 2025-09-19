import { TableContainer, Table, TableHead, TableCell, TableBody, Paper, Button, TableRow } from '@mui/material'
import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const View = () => {
    var [emp, setemp] = useState([])
    var Nav = useNavigate()
    axios.get(`http://${import.meta.env.VITE_BASE_URL}/view`)
        .then((res) => {
            setemp(res.data)
        })

    const Del = (id) => {
        if (confirm('Delete?') == true) {
            axios.delete(`http://${import.meta.env.VITE_BASE_URL}/delete/${id}`)
                .then((res) => {
                    alert(res.data)
                })
        }
    }
    const Upd = (val) => {
        Nav('/add', {state:  val} )
    }
    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Age</TableCell>
                        <TableCell>Dept</TableCell>
                        <TableCell>Salary</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {
                        emp.map((val) => {
                            return (
                                <TableRow key={val._id}>
                                    <TableCell>{val.Name}</TableCell>
                                    <TableCell>{val.Age}</TableCell>
                                    <TableCell>{val.Dept}</TableCell>
                                    <TableCell>{val.Salary}</TableCell>
                                    <TableCell><Button sx={{ background: 'green', color: 'white', borderRadius: 10, boxShadow: 5 }} onClick={() => Upd(val)}>Update</Button> &nbsp;
                                        <Button sx={{ background: 'red', color: 'white', borderRadius: 10, boxShadow: 5 }} onClick={() => Del(val._id)}>Delete</Button></TableCell>
                                </TableRow>

                            )
                        }
                        )
                    }
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default View
