import React, { useEffect, useState, useRef } from 'react';
import Nav from '../Nav';
import LoadingBar from 'react-top-loading-bar';
import {
  TextField,
  Box,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const SalesData = () => {
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const loadingBarRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        loadingBarRef.current.continuousStart();
        const response = await fetch('http://localhost:5000/api/sales');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setSalesData(
          data.map((sale) => ({
            ...sale,
            formattedDate: formatDate(sale.salesOrderDate),
          }))
        );
        setLoading(false);
        loadingBarRef.current.complete();
      } catch (error) {
        console.error('Error fetching sales data:', error);
        setLoading(false);
        loadingBarRef.current.complete();
      }
    };

    fetchSalesData();
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };

  const filteredSalesData = salesData.filter((sale) =>
    sale.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.salesOrderRef.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Nav />
      <LoadingBar color="#f11946" ref={loadingBarRef} />
      <div className="p-8 bg-white min-h-screen">
        <Box bgcolor="background.default" minHeight="100vh">
          <div className="flex justify-between items-center mb-4">
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={handleBack}
              sx={{
                display: { xs: 'flex', sm: 'flex' },
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <Typography
                variant="button"
                sx={{ display: { xs: 'none', sm: 'inline-block' } }}
              >
                Back
              </Typography>
            </Button>
            <Typography
              variant="h4"
              display="flex"
              alignItems="center"
              justifyContent="center"
              gutterBottom
            >
              Sales Data
            </Typography>
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-center mb-4">
            <div className="flex items-center justify-center mb-4 md:mb-0">
              <TextField
                variant="outlined"
                placeholder="Search"
                value={searchTerm}
                onChange={handleSearchChange}
                size="small"
                sx={{ marginRight: 2 }}
                InputProps={{
                  endAdornment: (
                    <IconButton>
                      <FiSearch />
                    </IconButton>
                  ),
                }}
              />
            </div>
          </div>
          {loading ? (
            <Typography align="center">Loading sales data...</Typography>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Sr. No</TableCell>
                    <TableCell>Customer Name</TableCell>
                    <TableCell>Sales Order Ref</TableCell>
                    <TableCell>Sales Order Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredSalesData.map((sale, index) => (
                    <TableRow
                      key={sale._id}
                      sx={{
                        cursor: 'pointer',
                        '&:hover': { backgroundColor: 'gray.100' },
                      }}
                      onClick={() =>
                        navigate(`/salesdetail/${sale._id}`)
                      } // Redirect to details page
                    >
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{sale.customerName}</TableCell>
                      <TableCell>{sale.salesOrderRef}</TableCell>
                      <TableCell>{sale.formattedDate}</TableCell>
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

export default SalesData;
