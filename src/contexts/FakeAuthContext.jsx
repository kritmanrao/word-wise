import { createContext, useContext, useReducer } from "react";

const AuthContext = createContext();

const initialState = {
  user: null,
  isAuthenticated: false,
};

const FAKE_USER = {
  name: "Jack",
  email: "jack@example.com",
  password: "qwerty",
  avatar: "https://i.pravatar.cc/100?u=zz",
};

function reducer(state, action) {
  switch (action.type) {
    case "logIn":
      return { ...state, user: action.payload, isAuthenticated: true };
    case "logOut":
      return { ...state, user: null, isAuthenticated: false };
    default:
      throw new Error("UnMatched type of action");
  }
}

function AuthProvider({ children }) {
  const [{ isAuthenticated, user }, dispatch] = useReducer(
    reducer,
    initialState
  );

  function logIn(email, password) {
    if (email === FAKE_USER.email && password === FAKE_USER.password) {
      dispatch({ type: "logIn", payload: FAKE_USER });
      return true;
    }
    return false;
  }
  function logOut() {
    dispatch({ type: "logOut" });
  }

  return (
    <AuthContext.Provider
      value={{
        user, 
        logIn,
        logOut,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("Auth context is used outside of AuthProvider");
  }
  return context;
}

export { AuthProvider, useAuth };
