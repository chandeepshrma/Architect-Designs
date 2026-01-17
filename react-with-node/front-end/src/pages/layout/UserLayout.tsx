import { Grid } from '@mui/material';
import { Dashboard } from '../user/Dashboard';
import ResponsiveAppBar from '../shared/AppBar';
import { red } from '@mui/material/colors';

export const UserLayout = () => {
    return (
        <>
            <Grid container spacing={2} sx={{ rowGap: 0, columnGap:2 }} bgcolor={'gray'} height={'100vh'} >
                <Grid size={12}>
                    <ResponsiveAppBar/>
                </Grid>               
                <Grid size={3} color={red} bgcolor={'red'}>
                    Aside
                </Grid>               
                <Grid size={9}>
                    <Dashboard/>
                </Grid>
            </Grid>
        </>
    )
}
