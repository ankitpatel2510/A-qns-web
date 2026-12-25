import { API_URL } from "../config";
import React, { useEffect, useState } from "react";
import { useAuth } from "../store/auth";

export const AdminContacts = () => {
  const [contactData, setContactData] = useState([]);

  const { authorizationToken } = useAuth();

  const getContactData = async () => {
    try {
      const response = await fetch(`${API_URL}/api/admin/contacts`, {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });
      const data = await response.json();
      console.log("contact data", data);
      if (response.ok) {
        // console.log(response);
        setContactData(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getContactData();
  }, []);
  return (
    <>
      <h1> Admin Contact Data </h1>
      {contactData.map((curContact, index) => {
        const { username, email, message } = curContact;
        return (
          <div key={index}>
            <p>{username}</p>
            <p>{email}</p>
            <p>{message}</p>
            <button className="btn">delete</button>
          </div>
        );
      })}
    </>
  );
};

export default AdminContacts;
