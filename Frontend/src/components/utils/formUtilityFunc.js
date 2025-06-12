import { useState } from "react";

export const useFormUtilities = ({ setError, clearErrors, unregister }) => {
  const [fileArr, setFileArr] = useState([]);
  const [customFacilityArr, setCustomFacilityArr] = useState([]);
  const [rentArr, setRentArr] = useState([{ id: Date.now() }]);
  const [deletedFiles, setDeletedFiles] = useState([]);

  const verifyFileCount = (newFiles) => {
    if (newFiles.length > 10 || newFiles.length + fileArr.length > 10) {
      // err msg for file upload limit
      setError("files", {
        type: "manual",
        message: "Can Not Upload More Than 10 Files",
      });
      newFiles.length = 10 - fileArr.length;
    }
  };

  const addFiles = (e) => {
    clearErrors("files");
    let newFiles = Array.from(e.target.files);
    verifyFileCount(newFiles);

    let msg = "";
    newFiles.map((file) => {
      const isDuplicate = fileArr.some((f) => f.name === file.name);
      if (isDuplicate) {
        msg += `${file.name} Already Exists,`;
        newFiles = newFiles.filter((f) => f.name !== file.name);
      }
    });

    // err msg for duplicate files
    if (msg) {
      setError("files", {
        type: "manual",
        message: msg,
      });
    }

    setFileArr((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (file) => {
    const newFileArr = fileArr.filter((f) => f.name != file.name);
    setDeletedFiles((prev) => [...deletedFiles, file]);
    setFileArr(newFileArr);
  };

  const addCustomFacility = () => {
    setCustomFacilityArr((prev) => [...prev, { id: Date.now() }]);
  };

  const removeCustomFacility = () => {
    const index = customFacilityArr.length - 1;
    setCustomFacilityArr((prev) => prev.slice(0, -1));
    unregister(`customFacilities.${index}`);
  };

  const addRent = () => {
    setRentArr((prev) => [...prev, { id: Date.now() }]);
  };

  const removeRent = () => {
    const index = rentArr.length - 1;
    setRentArr((prev) => prev.slice(0, -1));
    unregister(`rentCategories.${index}`);
  };

  return {
    // states
    fileArr,
    setFileArr,
    deletedFiles,
    setDeletedFiles,
    customFacilityArr,
    setCustomFacilityArr,
    rentArr,
    setRentArr,

    // functions
    addFiles,
    removeFile,
    addCustomFacility,
    removeCustomFacility,
    addRent,
    removeRent,
  };
};
