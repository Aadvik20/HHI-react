import api from "./axios";

export const uploadImage = async (file: File) => {

  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post(
    "/upload/image",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const uploadPdf = async (file: File) => {

  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post(
    "/upload/pdf",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};