import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import cartService from "../services/cartService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {

        const token = localStorage.getItem("token");

        if (token) {

            const storedUser = {
                token: token,
                userId: localStorage.getItem("userId"),
                fullName: localStorage.getItem("fullName"),
                email: localStorage.getItem("email")
            };

            setUser(storedUser);

            loadCartCount(storedUser.userId);
        }

    }, []);

    const loadCartCount = async (userId) => {

        if (!userId) {
            setCartCount(0);
            return;
        }

        try {

            const cart = await cartService.getCart(userId);

            setCartCount(cart?.totalItems || 0);

        }
        catch (error) {

            // If cart is empty and API returns 404,
            // simply show 0 on the cart icon.

            if (error.response?.status === 404) {
                setCartCount(0);
            }
            else {
                console.error(
                    "Unable to load cart count:",
                    error
                );
            }
        }
    };

    const login = async (userData) => {

        localStorage.setItem(
            "token",
            userData.token
        );

        localStorage.setItem(
            "userId",
            userData.userId
        );

        localStorage.setItem(
            "fullName",
            userData.fullName
        );

        localStorage.setItem(
            "email",
            userData.email
        );

        setUser(userData);

        await loadCartCount(userData.userId);
    };

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("fullName");
        localStorage.removeItem("email");

        setUser(null);

        setCartCount(0);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                cartCount,
                setCartCount,
                loadCartCount
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () =>
    useContext(AuthContext);