import React from 'react';
import { Box, Container, Typography, Grid, Fade } from '@mui/material';

const About = () => {
  return (
    <Box sx={{ py: 10, backgroundColor: '#f5f5f5' }}>
      <Container>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Fade in={true} timeout={1000}>
              <img
                src="https://images.unsplash.com/photo-1580584122047-9a2a7d3a3f15?auto=format&fit=crop&w=800&q=80"
                alt="About Architect"
                style={{ width: '100%', borderRadius: '16px' }}
              />
            </Fade>
          </Grid>
          <Grid item xs={12} md={6}>
            <Fade in={true} timeout={1000}>
              <Box>
                <Typography variant="h4" sx={{ mb: 2 }}>About Us</Typography>
                <Typography variant="body1">
                  We are passionate architects creating stunning interiors, exteriors, and elevations for houses and shops.
                  Our designs blend functionality with aesthetics to transform spaces into art.
                </Typography>
              </Box>
            </Fade>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
