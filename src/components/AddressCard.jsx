import { User, MapPin, Phone, Trash2, Edit } from "lucide-react";

export default function AddressCard({ address, onEdit, onDelete }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-5 flex flex-col gap-3 border border-gray-100 w-full max-w-sm">
      {/* Full Name */}
      <div className="flex items-start gap-3">
        <User className="text-gray-500 mt-1" size={22} />
        <div>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
            Full Name
          </p>
          <p className="text-base font-medium text-gray-800">{address.name}</p>
        </div>
      </div>

      {/* Phone */}
      <div className="flex items-start gap-3">
        <Phone className="text-gray-400 mt-1" size={22} />
        <div>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
            Phone
          </p>
          <p className="text-base font-medium text-gray-800">{address.phone}</p>
        </div>
      </div>

      {/* Address */}
      <div className="flex items-start gap-3">
        <MapPin className="text-gray-500 mt-1" size={22} />
        <div>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
            Address
          </p>
          <p className="text-base font-medium text-gray-800">
            {address.street}
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-between pt-2 mt-2 border-t border-gray-100">
        <button
          onClick={onEdit}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition"
        >
          <Edit size={16} />
          Edit
        </button>
        <button
          onClick={onDelete}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-sm font-medium transition"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
}