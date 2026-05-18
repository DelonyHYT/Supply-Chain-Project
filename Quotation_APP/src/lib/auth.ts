export type UserRole = "admin" | "supplier" | null;

export const setRole = (role: UserRole) => {
  if (role) {
    localStorage.setItem("userRole", role);
  } else {
    localStorage.removeItem("userRole");
  }
};

export const getRole = (): UserRole => {
  return localStorage.getItem("userRole") as UserRole;
};
