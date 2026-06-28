import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const USERS_KEY = "raizes_users";
const CURRENT_USER_KEY = "raizes_current_user";

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem(CURRENT_USER_KEY);

    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  function getUsers() {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  }

  function register(userData) {
    const users = getUsers();

    const emailAlreadyExists = users.some(
      (user) => user.email === userData.email
    );

    if (emailAlreadyExists) {
      return {
        success: false,
        message: "Este e-mail já está cadastrado.",
      };
    }

    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      cpf: userData.cpf,
      password: userData.password,
      points: 320,
      acceptedMarketing: userData.acceptedMarketing,
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));

    return {
      success: true,
      message: "Conta criada com sucesso.",
    };
  }

  function login(email, password) {
    const users = getUsers();

    const userFound = users.find(
      (user) => user.email === email && user.password === password
    );

    if (!userFound) {
      return {
        success: false,
        message: "E-mail ou senha incorretos.",
      };
    }

    const userWithoutPassword = {
      id: userFound.id,
      name: userFound.name,
      email: userFound.email,
      phone: userFound.phone,
      cpf: userFound.cpf,
      points: userFound.points,
      acceptedMarketing: userFound.acceptedMarketing,
    };

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
    setCurrentUser(userWithoutPassword);

    return {
      success: true,
      message: "Login realizado com sucesso.",
    };
  }

  function logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
    setCurrentUser(null);
  }

  function addPoints(userId, pointsToAdd) {
    const users = getUsers();

    const updatedUsers = users.map((user) =>
      user.id === userId
        ? {
            ...user,
            points: (user.points || 0) + pointsToAdd,
          }
        : user
    );

    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

    if (currentUser?.id === userId) {
      const updatedCurrentUser = {
        ...currentUser,
        points: (currentUser.points || 0) + pointsToAdd,
      };

      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedCurrentUser));

      setCurrentUser(updatedCurrentUser);
    }
  }

  function updateProfile(updatedData) {
  if (!currentUser) {
    return {
      success: false,
      message: "Nenhum usuário logado.",
    };
  }

  const users = getUsers();

  const updatedUsers = users.map((user) =>
    user.id === currentUser.id
      ? {
          ...user,
          name: updatedData.name,
          phone: updatedData.phone,
          cpf: updatedData.cpf,
          acceptedMarketing: updatedData.acceptedMarketing,
        }
      : user
  );

  localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

  const updatedCurrentUser = {
    ...currentUser,
    name: updatedData.name,
    phone: updatedData.phone,
    cpf: updatedData.cpf,
    acceptedMarketing: updatedData.acceptedMarketing,
  };

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedCurrentUser));
  setCurrentUser(updatedCurrentUser);

  return {
    success: true,
    message: "Perfil atualizado com sucesso.",
  };
}

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        register,
        login,
        logout,
        addPoints,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}