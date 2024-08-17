import React, { useState, useEffect, useRef } from 'react';
import { FiSearch } from 'react-icons/fi';
import Nav from '../Nav';
import { useNavigate } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';
import {
  TextField,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";
import { FilterList as FilterListIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { MdOutlineLibraryAdd } from "react-icons/md";

const CustomerData = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const loadingBarRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCustomerData();
  }, []);

  const fetchCustomerData = async () => {
    try {
      loadingBarRef.current.continuousStart(30); // Start the loading bar at 30%
      const response = await fetch("http://localhost:5000/api/customers");
      if (!response.ok) {
        throw new Error("Failed to fetch customer data");
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Invalid data format");
      }
      setCustomers(data);
      setLoading(false);
      loadingBarRef.current.complete(); // Complete the loading bar
    } catch (error) {
      console.error("Error:", error.message);
      setLoading(false);
      loadingBarRef.current.complete(); // Complete the loading bar on error
    }
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseFilterMenu = () => {
    setAnchorEl(null);
  };

  const handleFilterChange = (type) => {
    setSelectedFilters((prevFilters) =>
      prevFilters.includes(type)
        ? prevFilters.filter((filter) => filter !== type)
        : [...prevFilters, type]
    );
  };

  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };

  const handleAddItem = () => {
    navigate('/customer'); // Navigate to the Add Customer page
  };

  const handleRowClick = (customerId) => {
    navigate(`/customerdetail/${customerId}`); // Navigate to the customer details page
  };

  const filteredCustomers = customers.filter((customer) => {
    const displayName = customer.customerDisplayName || ""; // Default to empty string if undefined
    const customerId = customer.customerId || ""; // Default to empty string if undefined
    const matchesSearchTerm =
      displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customerId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilters =
      selectedFilters.length === 0 ||
      selectedFilters.includes(customer.customerType || ""); // Default to empty string if undefined
    return matchesSearchTerm && matchesFilters;
  });

  return (
    <>
      <Nav />
      <ToastContainer />
      <LoadingBar color="#f11946" ref={loadingBarRef} />
      <div className="p-4 md:p-8 bg-white min-h-screen">
        <Box bgcolor="background.default" minHeight="100vh">
          <div className="flex flex-col md:flex-row justify-between items-center mb-4">
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={handleBack}
              className="self-start md:self-auto md:mb-0"
              sx={{
                justifyContent: 'flex-start', // Align icon and text to the start
                padding: '8px', // Adjust padding
                minWidth: 'auto', // Remove min-width constraint
                display: 'flex',
              }}
            >
              <span className="hidden sm:inline">Back</span>
            </Button>
            <Typography variant="h4" align="center" gutterBottom>
              Customer Data
            </Typography>
            <Button
              variant="contained"
              startIcon={<MdOutlineLibraryAdd />}
              color="primary"
              onClick={handleAddItem}
              className="mb-2 md:mb-0"
            >
              Add Customer
            </Button>
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-center mb-4">
            <div className="flex flex-col md:flex-row items-center justify-center mb-4 md:mb-0">
              <TextField
                variant="outlined"
                placeholder="Search"
                value={searchTerm}
                onChange={handleSearch}
                size="small"
                sx={{ marginRight: { md: 2 }, marginBottom: { xs: 2, md: 0 } }}
                InputProps={{
                  endAdornment: (
                    <IconButton>
                      <FiSearch />
                    </IconButton>
                  ),
                }}
              />
              <Button
                variant="outlined"
                startIcon={<FilterListIcon />}
                onClick={handleFilterClick}
                sx={{ marginRight: { md: 2 }, marginBottom: { xs: 2, md: 0 } }}
              >
                Filter
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleCloseFilterMenu}
                PaperProps={{ sx: { width: 200 } }}
              >
                {["Business", "Individual"].map((type) => (
                  <MenuItem
                    key={type}
                    onClick={() => handleFilterChange(type)}
                  >
                    <input
                      type="checkbox"
                      checked={selectedFilters.includes(type)}
                      readOnly
                      style={{ marginRight: 8 }}
                    />
                    {type}
                  </MenuItem>
                ))}
              </Menu>
            </div>
          </div>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <TableContainer component={Paper} className="overflow-x-auto">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Sr. No</TableCell>
                    <TableCell>Customer Name</TableCell>
                    <TableCell>Customer ID</TableCell>
                    <TableCell>Customer Type</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredCustomers.map((customer, index) => (
                    <TableRow
                      key={customer._id}
                      sx={{
                        cursor: "pointer",
                        "&:hover": { backgroundColor: "gray.100" },
                      }}
                      onClick={() => handleRowClick(customer._id)}
                    >
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{customer.customerDisplayName}</TableCell>
                      <TableCell>{customer.customerId}</TableCell>
                      <TableCell>{customer.customerType}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      </div>
    </>
  );
};

export default CustomerData;
