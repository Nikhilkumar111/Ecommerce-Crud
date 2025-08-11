// Import create function from Zustand — this is what makes a store
import { create } from "zustand";

// Create a Zustand store called useProductStore
// "set" is a function provided by Zustand that lets you update the store's state
export const useProductStore = create((set) => ({

	// --- 1️⃣ STATE VARIABLES ---

	// products: an array that will hold all our product objects
	products: [],


	// --- 2️⃣ STATE SETTER FUNCTIONS ---

	// setProducts: a manual setter to replace the 'products' array
	// Useful when you just want to directly set products without calling an API
	setProducts: (products) => set({ products }),


	// --- 3️⃣ CRUD OPERATIONS (Create, Read, Update, Delete) ---

	// CREATE a new product (POST request to backend)
	createProduct: async (newProduct) => {
		// Validate required fields before sending request
		if (!newProduct.name || !newProduct.image || !newProduct.price) {
			return { success: false, message: "Please fill in all fields." };
		}
		try {
			// Send POST request to backend
			const res = await fetch("/api/products", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(newProduct), // Send the new product in request body
			});

			// Get raw text response
			const text = await res.text();
			// Parse text to JSON (if there's data)
			const data = text ? JSON.parse(text) : null;

			// If server says it failed, return error
			if (!res.ok || !data || !data.success) {
				return {
					success: false,
					message: (data && data.message) || "Failed to create product.",
				};
			}

			// If successful, add the new product to the existing array
			set((state) => ({ products: [...state.products, data.data] }));

			return { success: true, message: "Product created successfully" };
		} catch (error) {
			// Handles network errors
			return { success: false, message: error.message || "An error occurred." };
		}
	},


	// READ / FETCH all products (GET request to backend)
	fetchProducts: async () => {
		try {
			// Call backend API to get all products
			const res = await fetch("/api/products");
			const text = await res.text();
			const data = text ? JSON.parse(text) : null;

			// If failed, clear products
			if (!res.ok || !data || !data.success) {
				set({ products: [] });
				return;
			}

			// If successful, store fetched products in state
			set({ products: data.data });
		} catch {
			// If there's any error (network, server, etc.), clear products
			set({ products: [] });
		}
	},


	// DELETE a product (DELETE request)
	deleteProduct: async (pid) => {
		try {
			// Send delete request for a specific product by ID
			const res = await fetch(`/api/products/${pid}`, { method: "DELETE" });
			const text = await res.text();
			const data = text ? JSON.parse(text) : null;

			// If failed, return error message
			if (!res.ok || !data || !data.success) {
				return {
					success: false,
					message: (data && data.message) || "Failed to delete product.",
				};
			}

			// If successful, remove product from state (filter out the deleted one)
			set((state) => ({
				products: state.products.filter((product) => product._id !== pid),
			}));

			return { success: true, message: data.message };
		} catch (error) {
			return { success: false, message: error.message || "An error occurred." };
		}
	},


	// UPDATE a product (PUT request)
	updateProduct: async (pid, updatedProduct) => {
		try {
			// Send PUT request to update the product by ID
			const res = await fetch(`/api/products/${pid}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(updatedProduct), // Send updated data
			});
			const text = await res.text();
			const data = text ? JSON.parse(text) : null;

			// If failed, return error message
			if (!res.ok || !data || !data.success) {
				return {
					success: false,
					message: (data && data.message) || "Failed to update product.",
				};
			}

			// If successful, replace the updated product in state
			set((state) => ({
				products: state.products.map((product) =>
					product._id === pid ? data.data : product
				),
			}));

			return { success: true, message: data.message };
		} catch (error) {
			return { success: false, message: error.message || "An error occurred." };
		}
	},

})); 
