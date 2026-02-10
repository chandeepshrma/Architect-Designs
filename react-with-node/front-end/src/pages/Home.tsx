import { Box, Container, Grid, Typography, Button, Fade, Slide } from '@mui/material';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import interiorImg from '../assets/images/interior.jpg';
import exteriorImg from '../assets/images/exterior.jpg';
import houseImg from '../assets/images/house.png';
import shopImg from '../assets/images/shop.jpg';
import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { IconButton } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { TextField } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import type { NavigationOptions } from 'swiper/types';



const sliderData = [
  {
    title: 'Modern Interior Design',
    img: interiorImg,
  },
  {
    title: 'Luxury Exterior Elevation',
    img: exteriorImg,
  },
  {
    title: 'Elegant House Elevation',
    img: houseImg,
  },
  {
    title: 'Commercial Shop Design',
    img: shopImg,
  },
];

const bannerBg =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80';
const servicesBg =
  'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1920&q=80';

const services = [
  { title: 'Interior Designs', img: interiorImg, highlight: 'Interior' },
  { title: 'Exterior Designs', img: exteriorImg, highlight: 'Exterior' },
  { title: 'House Elevations', img: houseImg, highlight: 'House' },
  { title: 'Shop Elevations', img: shopImg, highlight: 'Shop' },
];

const Home = () => {
const prevRef = useRef<HTMLButtonElement | null>(null);
const nextRef = useRef<HTMLButtonElement | null>(null);
  // Banner animation
  const { ref: bannerRef, inView: bannerInView } = useScrollAnimation();

  return (
    <Box>
      {/* ================= BANNER SECTION ================= */}
      <Box
        ref={bannerRef}
        sx={{
          color: 'white',
          py: { xs: 8, md: 15 },
          backgroundImage: `linear-gradient(rgba(10,10,25,0.7), rgba(10,10,25,0.7)), url(${bannerBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Container>
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6}}>
              <Fade in={bannerInView} timeout={1000}>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 3 }}>
                    Transform Your{' '}
                    <Box component="span" sx={{ color: '#ff6f61' }}>
                      Dream
                    </Box>{' '}
                    Spaces Into Reality
                  </Typography>

                  <Typography sx={{ mb: 4, color: 'rgba(255,255,255,0.85)' }}>
                    Expert architectural designs for interiors, exteriors, house and shop elevations.
                  </Typography>

                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: '#ff6f61',
                      px: 5,
                      py: 1.5,
                      '&:hover': { backgroundColor: '#e65b50' },
                    }}
                  >
                    Get Started
                  </Button>
                </Box>
              </Fade>
            </Grid>

            <Grid size={{ xs: 12, md: 6}}>
              <Slide direction="up" in={bannerInView} timeout={1200}>
                <Box
                  component="img"
                  src={bannerBg}
                  alt="banner"
                  sx={{
                    width: '100%',
                    borderRadius: 3,
                    boxShadow: 4,
                  }}
                />
              </Slide>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ================= SERVICES SECTION ================= */}
      <Box
        sx={{
          py: 12,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${servicesBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
        }}
      >
        <Container>
          <Typography variant="h4" sx={{ textAlign: 'center', mb: 10, fontWeight: 'bold' }}>
            Our Services
          </Typography>

          {services.map((service) => {
            // const { ref, inView } = useScrollAnimation();

            return (
              <Grid
                ref={bannerRef}
                container
                spacing={6}
                alignItems="center"
                key={service.title}
                sx={{ mb: 10 }}
              >
                {/* Text */}
                <Grid size={{ xs: 12, md: 6}}>
                  <Fade in={bannerInView} timeout={1200}>
                    <Box>
                      <Typography variant="h4" sx={{ mb: 2 }}>
                        <Box component="span" sx={{ color: '#ff6f61' }}>
                          {service.highlight}
                        </Box>{' '}
                        {service.title.replace(service.highlight, '')}
                      </Typography>

                      <Typography sx={{ mb: 3, maxWidth: 450 }}>
                        Elegant, functional, and visually stunning designs tailored for you.
                      </Typography>

                      <Button
                        variant="contained"
                        sx={{
                          backgroundColor: '#ff6f61',
                          px: 4,
                          '&:hover': { backgroundColor: '#e65b50' },
                        }}
                      >
                        Learn More
                      </Button>
                    </Box>
                  </Fade>
                </Grid>

                {/* Image */}
                <Grid size={{ xs: 12, md: 6}}>
                  <Slide direction="up" in={bannerInView} timeout={1100}>
                    <Box
                      component="img"
                      src={service.img}
                      alt={service.title}
                      sx={{
                        width: '100%',
                        maxHeight: 350,
                        objectFit: 'cover',
                        borderRadius: 2,
                        boxShadow: 3,
                      }}
                    />
                  </Slide>
                </Grid>
              </Grid>
            );
          })}
        </Container>
        
      </Box>

{/* ================= SLIDER SECTION ================= */}
<Box
  sx={{
    py: 12,
    backgroundImage:
      'linear-gradient(rgba(10,10,25,0.85), rgba(10,10,25,0.85)), url(https://images.unsplash.com/photo-1493809842364-78817add7ffb)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: 'white',
  }}
>
  <Container sx={{ position: 'relative' }}>
    <Typography
      variant="h4"
      sx={{
        textAlign: 'center',
        mb: 6,
        fontWeight: 'bold',
      }}
    >
      Our Recent Projects
    </Typography>

    {/* LEFT ARROW */}
    <IconButton
      ref={prevRef}
      sx={{
        position: 'absolute',
        top: '55%',
        left: '-60px',
        color: 'white',
        backgroundColor: 'rgba(0,0,0,0.6)',
        '&:hover': { backgroundColor: '#ff6f61' },
      }}
    >
      <ArrowBackIosNewIcon />
    </IconButton>

    {/* RIGHT ARROW */}
    <IconButton
      ref={nextRef}
      sx={{
        position: 'absolute',
        top: '55%',
        right: '-60px',
        color: 'white',
        backgroundColor: 'rgba(0,0,0,0.6)',
        '&:hover': { backgroundColor: '#ff6f61' },
      }}
    >
      <ArrowForwardIosIcon />
    </IconButton>

    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      spaceBetween={30}
      slidesPerView={1}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      // navigation={{
      //   prevEl: prevRef.current,
      //   nextEl: nextRef.current,
      // }}
      onBeforeInit={(swiper) => {
        if(swiper.params.navigation){
          (swiper.params.navigation as NavigationOptions).prevEl = prevRef.current;
          (swiper.params.navigation as NavigationOptions).nextEl = nextRef.current;
        }
      }}
      breakpoints={{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      style={{ paddingBottom: '50px' }}
    >
      {sliderData.map((item, index) => (
        <SwiperSlide key={index}>
          <Box
            sx={{
              backgroundColor: '#111',
              borderRadius: 3,
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
              transition: 'transform 0.4s',
              '&:hover': { transform: 'translateY(-8px)' },
            }}
          >
            <Box
              component="img"
              src={item.img}
              alt={item.title}
              sx={{
                width: '100%',
                height: 260,
                objectFit: 'cover',
                transition: 'transform 0.6s',
                '&:hover': { transform: 'scale(1.08)' },
              }}
            />
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ textAlign: 'center', fontWeight: 'bold' }}>
                {item.title}
              </Typography>
            </Box>
          </Box>
        </SwiperSlide>
      ))}
    </Swiper>
  </Container>
</Box>

{/* ================= CONTACT US SECTION ================= */}
<Box
  sx={{
    py: 12,
    backgroundImage:
      'linear-gradient(rgba(10,10,25,0.9), rgba(10,10,25,0.9)), url(https://images.unsplash.com/photo-1497366216548-37526070297c)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: 'white',
  }}
>
  <Container>
    <Grid container spacing={6} alignItems="center">
      {/* LEFT CONTENT */}
      <Grid size={{ xs: 12, md: 6}}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 'bold', mb: 3 }}
        >
          Let’s Discuss Your{' '}
          <Box component="span" sx={{ color: '#ff6f61' }}>
            Project
          </Box>
        </Typography>

        <Typography sx={{ mb: 4, color: 'rgba(255,255,255,0.85)', maxWidth: 450 }}>
          Have an idea in mind? Get in touch with us for interior designs, exterior
          elevations, house and shop architecture solutions.
        </Typography>

        <Typography sx={{ mb: 1 }}>
          📍 <strong>Location:</strong> Your City, India
        </Typography>
        <Typography sx={{ mb: 1 }}>
          📞 <strong>Phone:</strong> +91 98765 43210
        </Typography>
        <Typography sx={{ mb: 1 }}>
          ✉️ <strong>Email:</strong> contact@yourcompany.com
        </Typography>
      </Grid>

      {/* RIGHT FORM */}
      <Grid size={{ xs: 12, md: 6}}>
        <Box
          sx={{
            backgroundColor: 'rgba(255,255,255,0.08)',
            p: 4,
            borderRadius: 3,
            backdropFilter: 'blur(6px)',
          }}
        >
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6}}>
              <TextField
                fullWidth
                placeholder="Your Name"
                variant="outlined"
                InputProps={{ sx: { color: 'white' } }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6}}>
              <TextField
                fullWidth
                placeholder="Your Email"
                variant="outlined"
                InputProps={{ sx: { color: 'white' } }}
              />
            </Grid>

            <Grid size={{ xs: 12}}>
              <TextField
                fullWidth
                placeholder="Your Message"
                multiline
                rows={4}
                variant="outlined"
                InputProps={{ sx: { color: 'white' } }}
              />
            </Grid>

            <Grid size={{ xs: 12}}>
              <Button
                fullWidth
                variant="contained"
                sx={{
                  backgroundColor: '#ff6f61',
                  py: 1.4,
                  fontWeight: 'bold',
                  '&:hover': { backgroundColor: '#e65b50' },
                }}
              >
                Send Message
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Grid>
    </Grid>
  </Container>
</Box>

{/* ================= COPYRIGHT & SOCIAL LINKS ================= */}
<Box
  sx={{
    py: 3,
    backgroundColor: '#0b0b1a',
    borderTop: '1px solid rgba(255,255,255,0.08)',
  }}
>
  <Container
    sx={{
      display: 'flex',
      flexDirection: { xs: 'column', md: 'row' },
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 2,
    }}
  >
    {/* Copyright */}
    <Typography
      variant="body2"
      sx={{ color: 'rgba(255,255,255,0.7)', textAlign: { xs: 'center', md: 'left' } }}
    >
      © {new Date().getFullYear()} Your Architecture Studio. All Rights Reserved.
    </Typography>

    {/* Social Links */}
    <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-end' } }}>
      <IconButton
        component="a"
        href="https://www.facebook.com/yourpage"
        target="_blank"
        sx={{ color: 'white', '&:hover': { color: '#3b5998' } }}
      >
        <FacebookIcon />
      </IconButton>

      <IconButton
        component="a"
        href="https://www.twitter.com/yourprofile"
        target="_blank"
        sx={{ color: 'white', '&:hover': { color: '#00acee' } }}
      >
        <TwitterIcon />
      </IconButton>

      <IconButton
        component="a"
        href="https://www.instagram.com/yourprofile"
        target="_blank"
        sx={{ color: 'white', '&:hover': { color: '#C13584' } }}
      >
        <InstagramIcon />
      </IconButton>

      <IconButton
        component="a"
        href="https://www.linkedin.com/in/yourprofile"
        target="_blank"
        sx={{ color: 'white', '&:hover': { color: '#0A66C2' } }}
      >
        <LinkedInIcon />
      </IconButton>
    </Box>
  </Container>
</Box>
    
    </Box>
  );
};

export default Home;
