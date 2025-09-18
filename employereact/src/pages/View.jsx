import { TableContainer, Table, TableHead, TableCell, TableBody, Paper, Button, TableRow } from '@mui/material'
import React, { useState } from 'react'
import axios from 'axios'

const View = () => {
    var [emp, setemp] = useState([])

    axios.get(`http://${import.meta.env.VITE_BASE_URL}:3000/view`)
        .then((res) => {
            setemp(res.data)
        })
    const Del = (id) => {
        if (confirm('Delete?') == true) {
            axios.delete(`http://${import.meta.env.VITE_BASE_URL}:3000/delete/${id}`)
                .then((res) => {
                    alert(res.data)
                })
        }
    }
    const Upd = (val) => {
        axios.put(`http://${import.meta.env.VITE_BASE_URL}:3000/update/${val._id}`)
            .then((res) => {
                alert(res.data)
            })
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
                {
                    emp.map((val) => {
                        return (
                            <TableBody>
                                <TableCell>{val.Name}</TableCell>
                                <TableCell>{val.Age}</TableCell>
                                <TableCell>{val.Dept}</TableCell>
                                <TableCell>{val.Salary}</TableCell>
                                <Button sx={{ background: 'green', color: 'white', borderRadius: 10 }} onClick={() => Upd(val)}>Update</Button>
                                <Button sx={{ background: 'red', color: 'white', borderRadius: 10 }} onClick={() => Del(val._id)}>Delete</Button>
                            </TableBody>
                        )
                    }
                    )
                }
            </Table>
        </TableContainer>
    )
}

export default View
