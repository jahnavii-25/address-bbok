import { createContext, useState, useEffect } from "react";

export const AddressContext = createContext();

export const AddressProvider = ({ children }) => {
  const [addresses, setAddresses] = useState(() => {
    return JSON.parse(localStorage.getItem("addresses")) || [];
  });

  const [editData, setEditData] = useState(null);

  useEffect(() => {
    localStorage.setItem("addresses", JSON.stringify(addresses));
  }, [addresses]);

  const addAddress = (addr) => setAddresses([...addresses, addr]);

  const deleteAddress = (id) =>
    setAddresses(addresses.filter((a) => a.id !== id));

  const updateAddress = (updated) =>
    setAddresses(addresses.map((a) => (a.id === updated.id ? updated : a)));

  return (
    <AddressContext.Provider
      value={{
        addresses,
        addAddress,
        deleteAddress,
        editData,
        setEditData,
        updateAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};