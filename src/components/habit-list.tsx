import { Box, Grid, Paper, Typography } from '@mui/material'
import React from 'react'
import useHabitStore from '../store/store'


const HabitList = () => {
    const{habits} = useHabitStore();
  return (
    <Box sx={{display:"flex",flexDirection:"column",gap:2,mt:4 }}>
       {habits.map((habit) =>(
        <Paper key={habit.id} elevation={2} sx={{p:2}} >
            <Grid container alignItems={"center"}>
                <Grid item xs={12} sm={6}>
                    <Typography variant='h6'>{habit.name}</Typography>
                    <Typography variant='body2' color='text.secondary'>{habit.frequency}</Typography>
                    
                </Grid>
                <Grid item xs={12} sm={6}>

                </Grid>
            </Grid>
        </Paper>
       ))}
    </Box>
  )
}

export default HabitList