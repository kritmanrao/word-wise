import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts";
import { useEffect } from "react";

function ProtectedRout({ children }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(
    function () {
      if (!isAuthenticated) {
        navigate("/", {
          replace: true,
        });
      }
    },
    [isAuthenticated, navigate]
  );

  return isAuthenticated ? children : null;
}

export default ProtectedRout;
