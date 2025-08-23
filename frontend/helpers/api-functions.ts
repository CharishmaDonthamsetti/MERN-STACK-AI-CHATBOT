import axios from "axios";

// Base config
axios.defaults.baseURL = "http://localhost:5000/api";
axios.defaults.withCredentials = true; // Makes sure cookies are sent

export const userLogin = async (email: string, password: string) => {
	try {
		const response = await axios.post("/user/login", { email, password });
		const data = response.data;
		return data;
	} catch (err: any) {
		throw new Error(`Error! Cannot Login. ${err.response?.data?.message || err.message}`);
	}
};

export const userSignup = async (name: string, email: string, password: string) => {
	try {
		const response = await axios.post("/user/signup", { name, email, password });
		return response.data;
	} catch (err: any) {
		throw new Error(`Error! Cannot Signup. ${err.response?.data?.message || err.message}`);
	}
};

export const getAuthStatus = async () => {
	try {
		const response = await axios.get("/user/auth-status");
		return response.data;
	} catch (err: any) {
		throw new Error(`Auth Error: ${err.response?.data?.message || err.message}`);
	}
};

export const postChatRequest = async (message: string) => {
	try {
		const response = await axios.post("/chat/new", { message });
		return response.data;
	} catch (err: any) {
		throw new Error(`Chat Error: ${err.response?.data?.message || err.message}`);
	}
};



export const getAllChats = async () => {
	try {
		const response = await axios.get("/chat/all-chats");
		return response.data;
	} catch (err: any) {
		throw new Error(`Get Chats Error: ${err.response?.data?.message || err.message}`);
	}
};



export const deleteAllChats = async () => {
	try {
		const response = await axios.delete("/chat/delete-all-chats");
		return response.data;
	} catch (err: any) {
		throw new Error(`Delete Chats Error: ${err.response?.data?.message || err.message}`);
	}
};



export const logoutUser = async () => {
	try {
		const response = await axios.get("/user/logout");
		return response.data;
	} catch (err: any) {
		throw new Error(`Logout Error: ${err.response?.data?.message || err.message}`);
	}
};
