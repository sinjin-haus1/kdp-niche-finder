'use client';

import { AppBar, Toolbar, Typography, Box, Button, Container } from '@mui/material';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';

export default function Navbar() {
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ bgcolor: 'white', borderBottom: '1px solid #eee' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <AutoGraphIcon sx={{ mr: 1, color: 'primary.main' }} />
          <Typography
            variant="h6"
            component="a"
            href="/"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              textDecoration: 'none',
              flexGrow: 1,
            }}
          >
            KDP Niche Finder
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button color="inherit" href="/">
              Home
            </Button>
            <Button color="inherit" href="#pricing">
              Pricing
            </Button>
            <Button variant="contained" color="primary" href="/login">
              Login
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
