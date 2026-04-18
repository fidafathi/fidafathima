
import axios from 'axios'
import React, { useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Grid } from '@mui/material';


const api = () => {
    var[user,setuser]=useState([])

    axios.get("https://fakestoreapi.com/product")
    .then((res)=>{
        setuser(res.data)
        console.log(user)
    })

  return (
    <div>
       <Grid container spacing={2}>
        {user.map((val)=>{
       return(

    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={val.image}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {val.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {val.description}
      </CardContent>
      <CardActions>
      </CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
    </Card>
  }
    </Grid>
 </div>
  )
)})

export default api
