import { Grid } from '@mui/material';
import ResponsiveAppBar from '../shared/AppBar';
import LandingPage from '../user/LandingPage.jsx';

export const UserLayout = () => {
    return (
        <>
            <Grid container spacing={2} sx={{ rowGap: 0, columnGap:2 }} bgcolor={'cyan'} >
                <Grid size={12}>
                    <ResponsiveAppBar/>
                </Grid>               
                <Grid size={12}>
                    <LandingPage />
                </Grid>               
                {/* <Grid size={3} color={red} bgcolor={'red'}>
                    Aside
                </Grid>               
                <Grid size={9}>
                    <Dashboard/>
                </Grid> */}
            </Grid>
        </>
    )
}
