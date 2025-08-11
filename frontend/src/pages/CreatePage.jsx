// Chakra UI components for layout, styling, inputs, and toast notifications
import {
  Box,
  Button,
  Container,
  Heading,
  Input,
  useColorModeValue,
  useToast,
  VStack,
} from "@chakra-ui/react";

// React hook for state management
import { useState } from "react";

// Import Zustand product store
import { useProductStore } from "../store/product";

const CreatePage = () => {
  // Local component state to hold the form input values
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });

  // Chakra UI toast for showing alerts
  const toast = useToast();

  // Get the createProduct function from Zustand store
  const { createProduct } = useProductStore();

  // Handle form submission
  const handleAddProduct = async () => {
    // Call Zustand action to create a new product
    const { success, message } = await createProduct(newProduct);

    // Show error toast if creation failed
    if (!success) {
      toast({
        title: "Error",
        description: message,
        status: "error",
        isClosable: true,
      });
    } else {
      // Show success toast
      toast({
        title: "Success",
        description: message,
        status: "success",
        isClosable: true,
      });
    }

    // Reset the form fields
    setNewProduct({ name: "", price: "", image: "" });
  };

  return (
    <Container maxW={"container.sm"}>
      <VStack spacing={8}>
        {/* Page heading */}
        <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}>
          Create New Product
        </Heading>

        {/* Card container with light/dark theme color support */}
        <Box
          w={"full"}
          bg={useColorModeValue("white", "gray.800")}
          p={6}
          rounded={"lg"}
          shadow={"md"}
        >
          <VStack spacing={4}>
            {/* Input field for product name */}
            <Input
              placeholder='Product Name'
              name='name'
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
            />

            {/* Input field for product price */}
            <Input
              placeholder='Price'
              name='price'
              type='number'
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
            />

            {/* Input field for image URL */}
            <Input
              placeholder='Image URL'
              name='image'
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.value })
              }
            />

            {/* Button to trigger product creation */}
            <Button colorScheme='blue' onClick={handleAddProduct} w='full'>
              Add Product
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

// Export component for use in routing
export default CreatePage;
