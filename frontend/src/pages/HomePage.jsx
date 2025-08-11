// Chakra UI components for layout and styling
import { Container, SimpleGrid, Text, VStack } from "@chakra-ui/react";

// React hook for side effects
import { useEffect } from "react";

// React Router's Link component to navigate to other pages
import { Link } from "react-router-dom";

// Import Zustand store
import { useProductStore } from "../store/product";

// Import individual product card UI
import ProductCard from "../components/ProductCard";

// Main homepage component
const HomePage = () => {
	// Destructure fetchProducts method and products state from store
	const { fetchProducts, products } = useProductStore();

	// Fetch products once when component mounts
	useEffect(() => {
		fetchProducts();
	}, [fetchProducts]);

	// Debug log to see what products were fetched
	console.log("products", products);

	return (
		<Container maxW='container.xl' py={12}>
			{/* Stack for vertical layout */}
			<VStack spacing={8}>
				{/* Title */}
				<Text
					fontSize={"30"}
					fontWeight={"bold"}
					bgGradient={"linear(to-r, cyan.400, blue.500)"}
					bgClip={"text"}
					textAlign={"center"}
				>
					Current Products 🚀
				</Text>

				{/* Grid layout for product cards */}
				<SimpleGrid
					columns={{
						base: 1, // 1 column on small screens
						md: 2,   // 2 columns on medium screens
						lg: 3,   // 3 columns on large screens
					}}
					spacing={10}
					w={"full"}
				>
					{/* Map over all products and render a ProductCard for each */}
					{products.map((product) => (
						<ProductCard key={product._id} product={product} />
					))}
				</SimpleGrid>

				{/* Show message if there are no products */}
				{products.length === 0 && (
					<Text fontSize='xl' textAlign={"center"} fontWeight='bold' color='gray.500'>
						No products found 😢{" "}
						{/* Link to create product page */}
						<Link to={"/create"}>
							<Text as='span' color='blue.500' _hover={{ textDecoration: "underline" }}>
								Create a product
							</Text>
						</Link>
					</Text>
				)}
			</VStack>
		</Container>
	);
};

// Export component for use in app
export default HomePage;
