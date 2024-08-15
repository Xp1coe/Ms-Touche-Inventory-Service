import React, { useState } from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, IconButton, Divider, Collapse, AppBar, Toolbar, Typography, Menu, MenuItem, Badge, Avatar } from '@mui/material';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { IoMdArrowDropdown, IoMdArrowDropup } from "react-icons/io";
import { Link } from 'react-router-dom';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SettingsIcon from '@mui/icons-material/Settings';
import PaidIcon from '@mui/icons-material/Paid';
import CategoryIcon from '@mui/icons-material/Category';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const Nav = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isDropdownOpenInventory, setIsDropdownOpenInventory] = useState(false);
    const [isDropdownOpenSales, setIsDropdownOpenSales] = useState(false);
    const [isDropdownOpenPurchase, setIsDropdownOpenPurchase] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const [profileAnchorEl, setProfileAnchorEl] = useState(null);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };
    const toggleDropdownInventory = () => {
        setIsDropdownOpenInventory(!isDropdownOpenInventory);
    };
    const toggleDropdownSales = () => {
        setIsDropdownOpenSales(!isDropdownOpenSales);
    };
    const toggleDropdownPurchase = () => {
        setIsDropdownOpenPurchase(!isDropdownOpenPurchase);
    };

    const handleNotificationsClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleNotificationsClose = () => {
        setAnchorEl(null);
    };

    const handleProfileClick = (event) => {
        setProfileAnchorEl(event.currentTarget);
    };

    const handleProfileClose = () => {
        setProfileAnchorEl(null);
    };

    return (
        <>
            <AppBar position="static" sx={{ bgcolor: '#1f2937', color: 'white' }}>
                <Toolbar>
                    <IconButton edge="start" color="inherit" aria-label="menu" onClick={toggleSidebar}>
                        <AiOutlineMenu fontSize="large" />
                    </IconButton>
                    <Typography variant="h6" sx={{ flexGrow: 1 }} component={Link} to="/dashboard">
                        MS Touche
                    </Typography>
                    {/* Notification Icon */}
                    <IconButton color="inherit" onClick={handleNotificationsClick}>
                        <Badge badgeContent={4} color="error">
                            <NotificationsIcon />
                        </Badge>
                    </IconButton>
                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleNotificationsClose}
                        PaperProps={{
                            style: {
                                width: '250px',
                            },
                        }}
                    >
                        <MenuItem onClick={handleNotificationsClose}>Notification 1</MenuItem>
                        <MenuItem onClick={handleNotificationsClose}>Notification 2</MenuItem>
                        <MenuItem onClick={handleNotificationsClose}>Notification 3</MenuItem>
                        <MenuItem onClick={handleNotificationsClose}>Notification 4</MenuItem>
                    </Menu>
                    <IconButton color="inherit">
                            <SettingsIcon />
                        </IconButton>
                    {/* Profile Icon */}
                    <IconButton color="inherit" onClick={handleProfileClick}>
                        <Avatar>
                            <AccountCircleIcon />
                        </Avatar>
                    </IconButton>
                    <Menu
                        anchorEl={profileAnchorEl}
                        open={Boolean(profileAnchorEl)}
                        onClose={handleProfileClose}
                        PaperProps={{
                            style: {
                                width: '200px',
                            },
                        }}
                    >
                        <MenuItem component={Link} to="/profile">Profile</MenuItem>
                        <MenuItem component={Link} to="/settings">Settings</MenuItem>
                        <MenuItem onClick={handleProfileClose}>Logout</MenuItem>
                    </Menu>
                </Toolbar>
            </AppBar>

            <Drawer
                anchor="left"
                open={isSidebarOpen}
                onClose={toggleSidebar}
                sx={{
                    width: 240,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: 240,
                        backgroundColor: '#1f2937', // gray-800
                        color: 'white',
                    },
                }}
            >
                <div style={{ width: '100%' }}>
                    <List>
                        <ListItem>
                            <ListItemText primary="MS Touche" />
                            <IconButton onClick={closeSidebar} sx={{ marginLeft: 'auto', color: 'white' }}>
                                <AiOutlineClose />
                            </IconButton>
                        </ListItem>
                        
                        <Divider />
                        <ListItem button component={Link} to="/dashboard">
                            <ListItemIcon><InventoryIcon sx={{ color: 'white' }} /></ListItemIcon>
                            <ListItemText primary="Dashboard" />
                        </ListItem>

                        <ListItem button onClick={toggleDropdownInventory}>
                            <ListItemIcon><CategoryIcon sx={{ color: 'white' }} /></ListItemIcon>
                            <ListItemText primary="Inventory" />
                            {isDropdownOpenInventory ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
                        </ListItem>
                        <Collapse in={isDropdownOpenInventory}>
                            <List component="div" disablePadding>
                                <ListItem button component={Link} to="/inventory/items">
                                    <ListItemText primary="Items" sx={{ pl: 4 }} />
                                </ListItem>
                                <ListItem button component={Link} to="/inventory/item-groups">
                                    <ListItemText primary="Item Groups" sx={{ pl: 4 }} />
                                </ListItem>
                                <ListItem button component={Link} to="/inventory/adjustments">
                                    <ListItemText primary="Inventory Adjustment" sx={{ pl: 4 }} />
                                </ListItem>
                            </List>
                        </Collapse>

                        <ListItem button onClick={toggleDropdownSales}>
                            <ListItemIcon><PaidIcon sx={{ color: 'white' }} /></ListItemIcon>
                            <ListItemText primary="Sales" />
                            {isDropdownOpenSales ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
                        </ListItem>
                        <Collapse in={isDropdownOpenSales}>
                            <List component="div" disablePadding>
                                <ListItem button component={Link} to="/customerdata">
                                    <ListItemText primary="Customer" sx={{ pl: 4 }} />
                                </ListItem>
                                <ListItem button component={Link} to="/salesdata">
                                    <ListItemText primary="Sales Order" sx={{ pl: 4 }} />
                                </ListItem>
                                <ListItem button component={Link} to="/invoicedata">
                                    <ListItemText primary="Invoices" sx={{ pl: 4 }} />
                                </ListItem>
                                <ListItem button component={Link} to="/payments-received">
                                    <ListItemText primary="Payments Received" sx={{ pl: 4 }} />
                                </ListItem>
                                <ListItem button component={Link} to="/sales-return">
                                    <ListItemText primary="Sales Return" sx={{ pl: 4 }} />
                                </ListItem>
                            </List>
                        </Collapse>

                        <ListItem button onClick={toggleDropdownPurchase}>
                            <ListItemIcon><LocalShippingIcon sx={{ color: 'white' }} /></ListItemIcon>
                            <ListItemText primary="Purchase" />
                            {isDropdownOpenPurchase ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
                        </ListItem>
                        <Collapse in={isDropdownOpenPurchase}>
                            <List component="div" disablePadding>
                                <ListItem button component={Link} to="/vendorbase">
                                    <ListItemText primary="Vendor" sx={{ pl: 4 }} />
                                </ListItem>
                                <ListItem button component={Link} to="/purchasedata">
                                    <ListItemText primary="Purchase Order" sx={{ pl: 4 }} />
                                </ListItem>
                                <ListItem button component={Link} to="/bills">
                                    <ListItemText primary="Bill" sx={{ pl: 4 }} />
                                </ListItem>
                                <ListItem button component={Link} to="/payments-given">
                                    <ListItemText primary="Payments Given" sx={{ pl: 4 }} />
                                </ListItem>
                                <ListItem button component={Link} to="/purchase-return">
                                    <ListItemText primary="Purchase Return" sx={{ pl: 4 }} />
                                </ListItem>
                            </List>
                        </Collapse>

                        <Divider />
                        <ListItem button component={Link} to="/settings">
                            <ListItemIcon><SettingsIcon sx={{ color: 'white' }} /></ListItemIcon>
                            <ListItemText primary="Settings" />
                        </ListItem>
                    </List>
                </div>
            </Drawer>
        </>
    );
};

export default Nav;
