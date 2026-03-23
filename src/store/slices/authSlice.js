import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import NetInfo from "@react-native-community/netinfo";

const API_URL = "http://10.10.10.17:8081";

const simpleHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString();
};

export const login = createAsyncThunk(
  "auth/login",
  async ({ username, password }, { getState, rejectWithValue }) => {
    try {
      const netState = await NetInfo.fetch();
      const isConnected = netState.isConnected;

      if (isConnected) {
        const response = await fetch(`${API_URL}/api/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });

        const json = await response.json();

        if (json.status !== 200) {
          return rejectWithValue(json.message || "Invalid credentials");
        }

        return {
          user: json.data.user,
          token: json.data.token,
          cachedUsername: username,
          cachedPassword: simpleHash(password),
          isOffline: false,
        };
      } else {
        const { cachedUsername, cachedPassword, user, token } = getState().auth;

        if (
          cachedUsername === username &&
          cachedPassword === simpleHash(password)
        ) {
          return {
            user,
            token,
            cachedUsername,
            cachedPassword,
            isOffline: true,
          };
        } else {
          return rejectWithValue("Invalid credentials (offline mode)");
        }
      }
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: null,
    isLoggedIn: false,
    isLoading: false,
    error: null,
    isOffline: false,
    cachedUsername: null,
    cachedPassword: null,
    welcomeMessage: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
      state.error = null;
      state.isOffline = false;
      state.welcomeMessage = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearWelcomeMessage: (state) => {
      state.welcomeMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isLoggedIn = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.cachedUsername = action.payload.cachedUsername;
        state.cachedPassword = action.payload.cachedPassword;
        state.isOffline = action.payload.isOffline;
        state.error = null;
        const firstName = action.payload.user?.first_name ?? "User";
        state.welcomeMessage = action.payload.isOffline
          ? `Welcome back, ${firstName}! (Offline Mode)`
          : `Welcome back, ${firstName}!`;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, clearError, clearWelcomeMessage } = authSlice.actions;
export default authSlice.reducer;
