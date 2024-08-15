// import React, { useState, useEffect, useRef } from 'react';
// import { FiSearch, FiFilter } from 'react-icons/fi';
// import Nav from '../Nav';
// import { Link } from 'react-router-dom';
// import LoadingBar from 'react-top-loading-bar';

// const InventoryData = () => {
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showFilterOptions, setShowFilterOptions] = useState(false);
//   const [selectedFilters, setSelectedFilters] = useState([]);
//   const loadingBarRef = useRef(null);

//   useEffect(() => {
//     fetchItemData();
//   }, []);

//   const fetchItemData = async () => {
//     try {
//       loadingBarRef.current.continuousStart(30); // Start the loading bar at 30%
//       const response = await fetch('http://localhost:5000/api/inventory/items');
//       if (!response.ok) {
//         throw new Error('Failed to fetch item data');
//       }
//       const data = await response.json();
//       if (!Array.isArray(data)) {
//         throw new Error('Invalid data format');
//       }
//       setItems(data);
//       setLoading(false);
//       loadingBarRef.current.complete(); // Complete the loading bar
//     } catch (error) {
//       console.error('Error:', error.message);
//       setLoading(false);
//       loadingBarRef.current.complete(); // Complete the loading bar on error
//     }
//   };

//   const handleSearch = (event) => {
//     setSearchTerm(event.target.value);
//   };

//   const toggleFilterOptions = () => {
//     setShowFilterOptions(!showFilterOptions);
//   };

//   const handleFilterChange = (event) => {
//     const { value, checked } = event.target;
//     if (checked) {
//       setSelectedFilters([...selectedFilters, value]);
//     } else {
//       setSelectedFilters(selectedFilters.filter(filter => filter !== value));
//     }
//   };

//   const filteredItems = items.filter((item) => {
//     const matchesSearchTerm = item.itemName.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesFilters = selectedFilters.length === 0 || selectedFilters.includes(item.category);
//     return matchesSearchTerm && matchesFilters && item.quantity > 0;
//   });

//   return (
//     <>
//       <Nav />
//       <LoadingBar color="#f11946" ref={loadingBarRef} />
//       <div className="p-8 bg-slate-300 min-h-screen">
//         <h1 className="text-3xl mb-4 text-center">Inventory Items</h1>
//         <div className="flex flex-col md:flex-row md:items-center justify-center mb-4">
//           <div className="relative mb-4 md:mb-0 md:mr-4">
//             <input
//               type="text"
//               placeholder="Search"
//               className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//               value={searchTerm}
//               onChange={handleSearch}
//             />
//             <FiSearch className="absolute top-3 right-3 text-gray-400" />
//           </div>
//           <div className="relative">
//             <button className="bg-gray-200 text-gray-600 px-4 py-2 rounded-md flex items-center" onClick={toggleFilterOptions}>
//               <FiFilter className="mr-2" />
//               Filter
//             </button>
//             {showFilterOptions && (
//               <div className="absolute top-10 right-0 bg-white border border-gray-300 rounded-lg shadow-lg p-4 mt-2">
//                 <div className="flex flex-wrap gap-4">
//                   {['Soap', 'Beauty Product', 'Creams', 'Perfume'].map((category) => (
//                     <label key={category} className="flex items-center">
//                       <input
//                         type="checkbox"
//                         value={category}
//                         checked={selectedFilters.includes(category)}
//                         onChange={handleFilterChange}
//                         className="mr-2"
//                       />
//                       {category}
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//         {loading ? (
//           <p>Loading...</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//             {filteredItems.map((item) => (
//               <div key={item._id} className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
//                 <p className="mb-2 text-lg font-semibold">{item.itemName}</p>
//                 <img
//                   src={item.image}
//                   alt={item.itemName}
//                   className="w-full h-48 object-cover mb-4 rounded"
//                   onError={(e) => {
//                     e.target.onerror = null;
//                     e.target.src = 'https://via.placeholder.com/150'; // Replace with your fallback image URL
//                   }}
//                 />
//                 <div className="mt-4 flex justify-center p-4">
//                   <Link to={`/itemdetail/${item._id}`} className="bg-blue-500 text-white px-4 py-2 rounded-md ml-2">
//                     View Details
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default InventoryData;
import React, { useState, useEffect, useRef } from "react";
import { FiSearch } from "react-icons/fi";
import Nav from "../Nav";
import { useNavigate } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";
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
import { FilterList as FilterListIcon } from "@mui/icons-material";
import { useLocation } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { MdOutlineLibraryAdd } from "react-icons/md";


const InventoryItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const loadingBarRef = useRef(null);

  const navigate = useNavigate();
  useEffect(() => {
    fetchItemData();
  }, []);

  const location = useLocation();

  useEffect(() => {
      if (location.state?.deleted) {
          toast.success('Item deleted successfully!');
          navigate(location.pathname, { replace: true, state: {} });
      }
  }, [location, navigate]);
  const fetchItemData = async () => {
    try {
      loadingBarRef.current.continuousStart(30); // Start the loading bar at 30%
      const response = await fetch("http://localhost:5000/api/inventory/items");
      if (!response.ok) {
        throw new Error("Failed to fetch item data");
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Invalid data format");
      }
      setItems(data);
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

  const handleRowClick = (itemId) => {
    navigate(`/itemdetail/${itemId}`);
  };

  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseFilterMenu = () => {
    setAnchorEl(null);
  };

  const handleFilterChange = (category) => {
    setSelectedFilters((prevFilters) =>
      prevFilters.includes(category)
        ? prevFilters.filter((filter) => filter !== category)
        : [...prevFilters, category]
    );
  };

  const handleAddItems = ()=>{
    navigate('/additems');
  }

  const filteredItems = items.filter((item) => {
    const itemName = item.itemName || ""; // Default to empty string if undefined
    const matchesSearchTerm = itemName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilters =
      selectedFilters.length === 0 ||
      selectedFilters.includes(item.category || ""); // Default to empty string if undefined
    return matchesSearchTerm && matchesFilters && (item.quantity || 0) > 0; // Default to 0 if undefined
  });

  return (
    <>
      <Nav />
      <ToastContainer />
      <LoadingBar color="#f11946" ref={loadingBarRef} />
      <div className="p-8 bg-white min-h-screen">
        <Box bgcolor="background.default" minHeight="100vh">
          <Button
            variant="outlined"
            onClick={() => navigate(-1)}
          >
            Back
          </Button>
          <Typography variant="h4" display="flex" alignItems="center" justifyContent="center" gutterBottom>
            Inventory
          </Typography>
          <div className="flex flex-col md:flex-row md:items-center justify-center mb-4">
            <div className="flex items-center justify-center mb-4 md:mb-0">
              <TextField
                variant="outlined"
                placeholder="Search"
                value={searchTerm}
                onChange={handleSearch}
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
              <Button
                variant="outlined"
                startIcon={<FilterListIcon />}
                sx={{ marginRight: 2 }}
                onClick={handleFilterClick}
              >
                Filter
              </Button>
              <Button
                variant="outlined"
                backgroundColor="blue"
                startIcon={<MdOutlineLibraryAdd />}
                onClick={handleAddItems}
              >
                Add Item
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleCloseFilterMenu}
                PaperProps={{ sx: { width: 200 } }}
              >
                {["Soap", "Beauty Product", "Creams", "Perfume"].map(
                  (category) => (
                    <MenuItem
                      key={category}
                      onClick={() => handleFilterChange(category)}
                    >
                      <input
                        type="checkbox"
                        checked={selectedFilters.includes(category)}
                        readOnly
                        style={{ marginRight: 8 }}
                      />
                      {category}
                    </MenuItem>
                  )
                )}
              </Menu>
            </div>
          </div>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Sr. No</TableCell>
                    <TableCell>Image</TableCell>
                    <TableCell>SKU No</TableCell>
                    <TableCell>Item Name</TableCell>
                    <TableCell>Selling Price</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredItems.map((item, index) => (
                    <TableRow
                      key={item._id}
                      onClick={() => handleRowClick(item._id)}
                      sx={{
                        cursor: "pointer",
                        "&:hover": { backgroundColor: "gray.100" },
                      }}
                    >
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>
                        <img
                          src={item.image}
                          alt={item.itemName}
                          className="w-16 h-16 object-cover rounded"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://via.placeholder.com/150"; // Replace with your fallback image URL
                          }}
                        />
                      </TableCell>
                      <TableCell>{item.sku}</TableCell>
                      <TableCell>{item.itemName}</TableCell>
                      <TableCell>{item.sellingPrice}</TableCell>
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

export default InventoryItems;
