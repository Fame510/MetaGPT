import React, { useState, useEffect } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  Typography, 
  CircularProgress
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    width: '100%',
    marginTop: theme.spacing(3),
    overflowX: 'auto',
  },
  table: {
    minWidth: 650,
  },
  tableHeader: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
  tableRow: {
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
    },
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '200px',
  },
}));

const ArbitrageOpportunities = () => {
  const classes = useStyles();
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        const response = await fetch('/api/arbitrage-opportunities');
        const data = await response.json();
        setOpportunities(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching arbitrage opportunities:', error);
        setLoading(false);
      }
    };

    fetchOpportunities();
    const interval = setInterval(fetchOpportunities, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, []);

  if (typeof window === 'undefined') {
    return null; // Return null on the server-side
  }

  if (loading) {
    return (
      <div className={classes.loading}>
        <CircularProgress />
      </div>
    );
  }

  return (
    <div className={classes.root}>
      <Typography variant="h4" gutterBottom>
        Arbitrage Opportunities
      </Typography>
      <TableContainer component={Paper}>
        <Table className={classes.table} aria-label="arbitrage opportunities table">
          <TableHead>
            <TableRow className={classes.tableHeader}>
              <TableCell>Strategy</TableCell>
              <TableCell align="right">Bet Details</TableCell>
              <TableCell align="right">Score</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {opportunities.map((opportunity, index) => (
              <TableRow key={index} className={classes.tableRow}>
                <TableCell component="th" scope="row">
                  {opportunity.strategy}
                </TableCell>
                <TableCell align="right">
                  {opportunity.bet_details ? (
                    <>
                      Team A: {opportunity.bet_details.team_A.toFixed(2)}<br />
                      Team B: {opportunity.bet_details.team_B.toFixed(2)}<br />
                      Profit Margin: {opportunity.bet_details.profit_margin.toFixed(2)}%<br />
                      Arb %: {(opportunity.bet_details.arb_percentage * 100).toFixed(2)}%
                    </>
                  ) : 'N/A'}
                </TableCell>
                <TableCell align="right">{opportunity.score.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default ArbitrageOpportunities;

