import { useForm } from "react-hook-form";
import axios from "axios";
import Swal from "sweetalert2";
import { useFormUtilities } from "../utils/formUtilityFunc.js";
import { useNavigate } from "react-router-dom";
import Form from "../helper/Form.jsx";

function AddListing() {
  const navigate = useNavigate();
  
  //  Use useForm and store full methods
  const methods = useForm();
  const { setError, unregister, clearErrors } = methods;

  // Pass these into utility hook
  const formUtils = useFormUtilities({ setError, clearErrors, unregister });
  const { fileArr } = formUtils;

  const addListing = async (data) => {
    const { customFacilities, facilities, minRent, maxRent } = data;
    if (minRent > maxRent) {
      setError("minRent", {
        type: "manual",
        message: "Minimum rent must be less than or equal to maximum rent",
      });
      return;
    }

    const formData = new FormData();

    fileArr.forEach((file) => {
      formData.append("files", file);
    });

    delete data.files;
    delete data.facilities;
    delete data.customFacilities;

    const updatedData = {
      ...data,
      facility: { facilities, customFacilities },
    };

    formData.append("data", JSON.stringify(updatedData));

    try {
      const result = await axios.post(
        "http://localhost:3000/owner/newListing",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (result.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Listing Added Successfully",
          text: "Redirecting...",
          timer: 1000,
          showConfirmButton: false,
        }).then(() => {
          navigate("/myListings");
        });
      }
    } catch (error) {
      console.error(error?.response?.data?.message || "Upload failed");
    }
  };

  return (
    <Form
      formFunc={addListing}
      formUtils={formUtils}
      isUpdateForm={false}
      listingId={null}
      methods={methods} // ✅ pass full methods to Form
    />
  );
}

export default AddListing;
