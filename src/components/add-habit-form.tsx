import { TextField, Box, FormControl, Select, InputLabel, MenuItem, Button } from "@mui/material";
import React, { useState } from "react";
import useHabitStore from "../store/store";

const AddHabitForm = () => {
    const [name, setName] = useState("");
    const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
    const {habits,addHabit} = useHabitStore();
        console.log(habits);
    const handleSubmit = (e:React.FormEvent)=>{
        e.preventDefault();
        if(name.trim()){
            addHabit(name,frequency);
            setName("")
        }
    }


    return (
        <form onSubmit={handleSubmit}>
            <Box
            sx={{
                display:"flex",
                flexDirection:'column',
                gap:2,
                }}>
                <TextField
                    label="Habit name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter habit name"
                    fullWidth
                />
                <FormControl fullWidth>
                <InputLabel>Freuquency</InputLabel>
                <Select
                    value={frequency}
                    label="frequency"
                    onChange={(e) => setFrequency(e.target.value as "daily"|"weekly")}
                >
                    <MenuItem value="daily">Daily</MenuItem>
                    <MenuItem value="weekly">Weekly</MenuItem>
                </Select>
            </FormControl>
            <Button type="submit" variant="contained" color="primary">
                Add a habbit
            </Button>
            </Box>
            
        </form>
    );
};

export default AddHabitForm;