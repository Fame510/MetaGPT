import React from 'react';
import { Container, Typography, Box } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import dynamic from 'next/dynamic';

const ArbitrageOpportunities = dynamic(() => import('./ArbitrageOpportunities'), { ssr: false });

const useStyles = makeStyles((theme) => ({
  root: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },
  title: {
    marginBottom: theme.spacing(4),
  },
}));

function HomePage() {
  const classes = useStyles();

  return (
    <Container className={classes.root}>
      <Typography variant="h2" component="h1" align="center" className={classes.title}>
        Sports Arbitrage Betting App
      </Typography>
      <Box my={4}>
        <ArbitrageOpportunities />
      </Box>
    </Container>
  );
}

export default HomePage;

