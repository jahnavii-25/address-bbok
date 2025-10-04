import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AddressProvider } from "./context/AddressContext";
import AddressForm from "./components/AddressForm";
import AddressList from "./components/AddressList";

export default function App() {
  return (
    <AddressProvider>
      <Router>
        <Routes>
          <Route path="/form" element={<AddressForm />} />
          <Route path="/addresses" element={<AddressList />} />
          <Route path="*" element={<Navigate to="/addresses" />} />
        </Routes>
      </Router>
    </AddressProvider>
  );
}