// Chakra UI components for layout, buttons, text, and color mode handling
import {
  Button,
  Container,
  Flex,
  HStack,
  Text,
  useColorMode,
} from "@chakra-ui/react";

// React Router for client-side navigation
import { Link } from "react-router-dom";

// Chakra UI icon for adding a product
import { PlusSquareIcon } from "@chakra-ui/icons";

// Moon icon for dark mode toggle
import { IoMoon } from "react-icons/io5";

// Sun icon for light mode toggle
import { LuSun } from "react-icons/lu";


const Navbar = () => {
  // Access Chakra UI's color mode (light/dark) and toggle function
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Container maxW={"1140px"} px={4}>
      {/* Flex container for nav items, responsive for small screens */}
      <Flex
        h={16}
        alignItems={"center"}
        justifyContent={"space-between"}
        flexDir={{
          base: "column", // Stack vertically on mobile
          sm: "row",      // Horizontal layout on small and up
        }}
      >
        {/* Brand Title with gradient text */}
        <Text
          fontSize={{ base: "22", sm: "28" }}
          fontWeight={"bold"}
          textTransform={"uppercase"}
          textAlign={"center"}
          bgGradient={"linear(to-r, cyan.400, blue.500)"}
          bgClip={"text"}
        >
          {/* Home link */}
          <Link to={"/"}>Product Store 🛒</Link>
        </Text>

        {/* Horizontal stack for buttons (Add + Theme Toggle) */}
        <HStack spacing={2} alignItems={"center"}>
        {/* Link to Create Page */}
<Link to={"/create"}>
  <Button>
    <PlusSquareIcon fontSize={20} />
  </Button>
</Link>

{/* Button to toggle between light and dark mode */}
<Button onClick={toggleColorMode}>
  {colorMode === "light" ? <IoMoon /> : <LuSun size='20' />}
</Button>

{/* Link to Login Page */}
<Link to={"/login"}>
  <Button>Login</Button>
</Link>

{/* Link to Signup Page */}
<Link to={"/signup"}>
  <Button>SignUp</Button>
</Link>

        </HStack>
      </Flex>
    </Container>
  );
};

export default Navbar;
