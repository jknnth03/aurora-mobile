import NetInfo from "@react-native-community/netinfo";

const API_URL = "https://your-api.com/api"; // TODO: replace with your actual API URL

// Simple hash for caching password — not for production security
const simpleHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString();
};

export const loginUser = async (username, password) => {
  const netState = await NetInfo.fetch();
  const isConnected = netState.isConnected;

  if (isConnected) {
    // ✅ Online — call API
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message || "Invalid credentials");
    }

    const data = await response.json();

    return {
      user: data.user,
      token: data.token,
      username: username,
      hashedPassword: simpleHash(password), // cache hashed password
    };
  } else {
    // ✅ Offline — validate against cache
    // cachedUsername and cachedPassword are passed from Redux state
    throw new Error("OFFLINE_MODE"); // signal to handle offline in thunk
  }
};
