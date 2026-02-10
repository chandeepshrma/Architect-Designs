import { useState, type ChangeEvent } from 'react';
import { Box, Container, Typography, TextField, Button, Fade } from '@mui/material';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Message sent! Name: ${formData.name}, Email: ${formData.email}`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="sm">
        <Fade in={true} timeout={1000}>
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Typography variant="h4" sx={{ textAlign: 'center', mb: 2 }}>Contact Us</Typography>
            <TextField label="Name" name="name" value={formData.name} onChange={handleChange} required />
            <TextField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
            <TextField label="Message" name="message" multiline rows={4} value={formData.message} onChange={handleChange} required />
            <Button type="submit" variant="contained" sx={{ backgroundColor: '#ff6f61' }}>Send Message</Button>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default Contact;
