import { useContext } from "react";
import { Link } from "react-router-dom";
import { AddressContext } from "../context/AddressContext";
import AddressCard from "./AddressCard";

export default function AddressList() {
  const { addresses, deleteAddress } = useContext(AddressContext);

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Saved Addresses</h2>
        <Link to="/form" className="bg-green-500 text-white px-4 py-2 rounded">
          Add New
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {addresses.length === 0 ? (
          <p>No addresses added yet.</p>
        ) : (
          addresses.map((a) => (
            <AddressCard key={a.id} address={a} onDelete={deleteAddress} />
          ))
        )}
      </div>
    </div>
  );
}