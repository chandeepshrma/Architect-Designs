import { Box, AppBar, Toolbar, Typography, Button, Container, Grid, Card, CardContent, CardMedia } from '@mui/material';
import { motion } from 'framer-motion';

// Images (replace with your own images in /assets/images/)
import interiorImg from '../../assets/images/interior.jpg';
import exteriorImg from '../../assets/images/exterior.jpg';
import houseImg from '../../assets/images/house.png';
import shopImg from '../../assets/images/shop.jpg';

const services = [
  { title: 'Interior Designs', img: interiorImg },
  { title: 'Exterior Designs', img: exteriorImg },
  { title: 'House Elevations', img: houseImg },
  { title: 'Shop Elevations', img: shopImg },
];

const LandingPage = () => {
  return (
    <Box>
      {/* Navbar */}
      <AppBar position="static" sx={{ backgroundColor: '#1a1a1a' }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6" component="div">Architect Designs</Typography>
          <Box>
            <Button sx={{ color: 'white' }}>fgfdh</Button>
            <Button sx={{ color: 'white' }}>Services</Button>
            <Button sx={{ color: 'white' }}>About</Button>
            <Button sx={{ color: 'white' }}>Contact</Button>
            <Button sx={{ color: 'white' }} variant="contained">Contained</Button>

          </Box>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          height: '80vh',
          backgroundImage: 'url(https://images.unsplash.com/photo-1560448204-2f52e9a1f1a8?auto=format&fit=crop&w=1950&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: 'white',
          px: 2,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Typography variant="h2" sx={{ fontWeight: 'bold' }}>Transforming Spaces into Art</Typography>
          <Typography variant="h5" sx={{ mt: 2 }}>We create stunning interiors, exteriors, and elevations for houses & shops</Typography>
          <Button variant="contained" sx={{ mt: 4, backgroundColor: '#ff6f61' }}>Get Started</Button>
        </motion.div>
      </Box>

      {/* Services Section */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h4" sx={{ textAlign: 'center', mb: 6 }}>Our Services</Typography>
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid key={service.title} size={{ xs: 12, sm: 6, md: 3 }}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card sx={{ maxWidth: 345, mx: 'auto', borderRadius: 3, boxShadow: 3 }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={service.img}
                    alt={service.title}
                  />
                  <CardContent>
                    <Typography variant="h6" component="div">{service.title}</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* About Section */}
      <Box sx={{ py: 10, backgroundColor: '#f5f5f5' }}>
        <Container>
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.img
                src="https://images.unsplash.com/photo-1580584122047-9a2a7d3a3f15?auto=format&fit=crop&w=800&q=80"
                alt="About Architect"
                style={{ width: '100%', borderRadius: '16px' }}
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >
                <Typography variant="h4" sx={{ mb: 2 }}>About Us</Typography>
                <Typography variant="body1">
                  We are passionate architects creating stunning interiors, exteriors, and elevations for houses and shops.
                  Our designs blend functionality with aesthetics to transform spaces into art.
                </Typography>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 4, backgroundColor: '#1a1a1a', color: 'white', textAlign: 'center' }}>
        <Typography>© 2026 Architect Designs. All rights reserved.</Typography>
      </Box>
    </Box>
  );
};

export default LandingPage;
