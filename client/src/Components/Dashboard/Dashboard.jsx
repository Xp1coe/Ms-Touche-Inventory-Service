import React, { useState, useEffect } from 'react';
import { Typography, Paper, Box, Container, Grid, Fab, Tooltip, Badge } from '@mui/material';
import { Add as AddIcon, Close as CloseIcon, Inventory2 as InventoryIcon, LocalShipping as ShippingIcon, LocalOffer as OfferIcon, Receipt as ReceiptIcon, ShoppingCart as ShoppingCartIcon } from '@mui/icons-material';
import { Link } from 'react-router';
import Nav from './Nav';

const Dashboard = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [inventoryTotal, setInventoryTotal] = useState(0);

    const toggleButton = () => {
        setIsToggled(prevState => !prevState);
    };

    useEffect(() => {
        const fetchInventoryData = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/items');
                if (!response.ok) {
                    throw new Error('Failed to fetch inventory data');
                }
                const data = await response.json();
                const total = data.reduce((sum, item) => sum + item.stock, 0);
                setInventoryTotal(total);
            } catch (error) {
                console.error('Error:', error.message);
            }
        };

        fetchInventoryData();
    }, []);

    return (
        <>
            <Nav />
            <Box sx={{ bgcolor: 'background.paper', minHeight: '100vh', py: 4 }}>
                <Container maxWidth="md">
                    <Typography variant="h4" gutterBottom align="center" color="primary">
                        Sales Activity
                    </Typography>

                    <Grid container spacing={3}>
                        {/* Cards for Sales Activities */}
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center', borderRadius: '20px' }}>
                                <Badge color="secondary" variant="dot" overlap="circular">
                                    <InventoryIcon fontSize="large" color="error" />
                                </Badge>
                                <Box ml={2}>
                                    <Typography variant="h6">Quantity to be Packed</Typography>
                                    <Typography variant="h4">0</Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center', borderRadius: '20px' }}>
                                <Badge color="secondary" variant="dot" overlap="circular">
                                    <ShippingIcon fontSize="large" color="primary" />
                                </Badge>
                                <Box ml={2}>
                                    <Typography variant="h6">Packages To be Shipped</Typography>
                                    <Typography variant="h4">0</Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center', borderRadius: '20px' }}>
                                <Badge color="secondary" variant="dot" overlap="circular">
                                    <OfferIcon fontSize="large" color="warning" />
                                </Badge>
                                <Box ml={2}>
                                    <Typography variant="h6">Packages to be Delivered</Typography>
                                    <Typography variant="h4">0</Typography>
                                </Box>
                            </Paper>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center', borderRadius: '20px' }}>
                                <Badge color="secondary" variant="dot" overlap="circular">
                                    <ReceiptIcon fontSize="large" color="success" />
                                </Badge>
                                <Box ml={2}>
                                    <Typography variant="h6">Quantity to be Invoiced</Typography>
                                    <Typography variant="h4">0</Typography>
                                </Box>
                            </Paper>
                        </Grid>
                    </Grid>

                    <Box mt={4} textAlign="center">
                        <Typography variant="h4" gutterBottom color="primary">
                            Inventory Summary
                        </Typography>
                        <Typography variant="subtitle1">(In Quantity)</Typography>
                    </Box>

                    <Paper elevation={3} sx={{ p: 2, mt: 2, borderRadius: '20px' }}>
                        <Link to='/inventory/items' style={{ textDecoration: 'none', color: 'inherit' }}>
                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                <Box display="flex" alignItems="center">
                                    <Badge color="secondary" variant="dot" overlap="circular">
                                        <InventoryIcon fontSize="large" color="primary" />
                                    </Badge>
                                    <Box ml={2}>
                                        <Typography variant="h6">In Hand</Typography>
                                        <Typography variant="h4">{inventoryTotal}</Typography>
                                    </Box>
                                </Box>
                                <Box display="flex" alignItems="center">
                                    <Badge color="secondary" variant="dot" overlap="circular">
                                        <ShoppingCartIcon fontSize="large" color="warning" />
                                    </Badge>
                                    <Box ml={2}>
                                        <Typography variant="h6">To be received</Typography>
                                        <Typography variant="h4">0</Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Link>
                    </Paper>
                </Container>

                <Tooltip title={isToggled ? 'Close Menu' : 'Open Menu'} placement="left">
                    <Fab
                        color="primary"
                        aria-label={isToggled ? 'Close' : 'Add'}
                        sx={{ position: 'fixed', bottom: 16, right: 16 }}
                        onClick={toggleButton}
                    >
                        {isToggled ? <CloseIcon /> : <AddIcon />}
                    </Fab>
                </Tooltip>

                {isToggled && (
                    <Box position="fixed" bottom={80} right={16} display="flex" flexDirection="column" alignItems="flex-end">
                        <Tooltip title="Customer" placement="left">
                            <Fab color="error" sx={{ mb: 2 }}>
                                <Link to="/customer" style={{ color: 'white' }}>
                                    <ShoppingCartIcon />
                                </Link>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Items" placement="left">
                            <Fab color="success" sx={{ mb: 2 }}>
                                <Link to="/additems" style={{ color: 'white' }}>
                                    <InventoryIcon />
                                </Link>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Sales Order" placement="left">
                            <Fab color="primary" sx={{ mb: 2 }}>
                                <Link to="/salesorder" style={{ color: 'white' }}>
                                    <ShoppingCartIcon />
                                </Link>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Purchase Order" placement="left">
                            <Fab color="warning" sx={{ mb: 2 }}>
                                <Link to="/purchaseorder" style={{ color: 'white' }}>
                                    <ReceiptIcon />
                                </Link>
                            </Fab>
                        </Tooltip>
                        <Tooltip title="Invoice" placement="left">
                            <Fab color="info" sx={{ mb: 2 }}>
                                <Link to="/invoice" style={{ color: 'white' }}>
                                    <ReceiptIcon />
                                </Link>
                            </Fab>
                        </Tooltip>
                    </Box>
                )}
            </Box>
        </>
    );
};

export default Dashboard;
