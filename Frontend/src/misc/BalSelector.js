import axios from 'axios';
import { atom, selector } from 'recoil';

export const BalanceState = selector({
    key: "BalanceState",
    get: async () => {
        const token = localStorage.getItem("token");
        try {
            const response = await axios.get("http://localhost:3000/api/v1/account/balance", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            return {
                balance: response.data.current_balance,
                walletId: response.data.walletId
            };
        } catch (error) {
            console.log("Error fetching users:", error);
            throw error;
        }
    }
})


export const historyState = selector({
    key: "historyStateDefault",
    get: async () => {
        const token = localStorage.getItem("token");
        try {
            const response = await axios.get("http://localhost:3000/api/v1/account/transhistory", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            return {
                transHistory: response.data.transactions
            };
        }
        catch (error) {
            console.log("Error fetching users:", error);
            throw error;
        }
    }
})

// export const BalanceState = selector({
//   key: "BalanceState",
//   get: async () => {
//     const token = localStorage.getItem("token");
//     if (!token) throw new Error("No token");
//     const response = await axios.get("http://localhost:3000/api/v1/account/balance", {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//     return {
//       balance: response.data.current_balance,
//       walletId: response.data.walletId,
//     };
//   },
// });
