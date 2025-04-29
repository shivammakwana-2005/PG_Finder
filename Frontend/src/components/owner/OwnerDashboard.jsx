import React from "react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function OwnerDashboard() {
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getData() {
      try {
        const result = await axios.get("http://localhost:3000/owner/listing", {
          withCredentials: true,
        });
        console.log(result);
        setListings(result.data.data.listings);
      } catch (error) {
        console.error(error.response.data.message);
      }
    }
    getData();
  }, []);

  function handleClick(id) {
    navigate(`/listing/${id}`);
  }

  if(!listings && listings.length==0){
    return 
  }
}

export default OwnerDashboard;
