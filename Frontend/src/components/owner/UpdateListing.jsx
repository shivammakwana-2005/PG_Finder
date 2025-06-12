import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import Swal from "sweetalert2";
import { useFormUtilities } from "../utils/formUtilityFunc.js";
import Form from "../helper/Form.jsx";

function UpdateListing() {
  const navigate = useNavigate();
  const { listingId } = useParams();

  const methods = useForm();

  const {setError, clearErrors, unregister} = methods;

  const formUtils = useFormUtilities({ setError, clearErrors, unregister });

  const { fileArr, deletedFiles } = formUtils;

  const updateListing = async (data) => {
    const { customFacilities, facilities, minRent, maxRent } = data;

    if (minRent > maxRent) {
      setError("minRent", {
        type: "manual",
        message: "Minimum rent must be less than or equal to maximum rent",
      });
      return;
    }

    delete data.facilities;
    delete data.customFacilities;

    let updatedData = {
      ...data,
      facility: { facilities, customFacilities },
      fileArr,
      deletedFiles,
    };

    const formData = new FormData();
    formData.append("data", JSON.stringify(updatedData));
    // Append files

    fileArr.forEach((file) => {
      formData.append("files", file);
    });

    console.log([...formData.entries()]);

    try {
      const result = await axios.put(
        `http://localhost:3000/owner/listing/${listingId}`,
        formData,
        {
          withCredentials: true,
        }
      );
      // ✅ Only if result is successful
      if (result.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Listing Updated Sucessfully",
          text: "Redirecting...",
          timer: 1000,
          showConfirmButton: false,
        }).then(() => {
          navigate("/myListings");
        });
      }
    } catch (error) {
      console.error(error.response.data.message);
    }
  };

  return (
    <Form
      formFunc={updateListing}
      formUtils={formUtils}
      isUpdateForm={true}
      listingId={listingId}
      methods={methods}
    />
  );
}

export default UpdateListing;
