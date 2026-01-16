import { Routes, Route } from "react-router-dom";

const Dashboard = () => (
  <div style={{ padding: 40 }}>
    <h1>Dashboard Page</h1>
  </div>
);

const Login = () => (
  <div style={{ padding: 40 }}>
    <h1>Login Page</h1>
  </div>
);

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default AppRoutes;


