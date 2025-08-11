import {
  Box,
  Button,
  Container,
  Heading,
  Input,
  useToast,
  VStack
} from "@chakra-ui/react";
import { useState } from "react";
// import { Navigate } from "react-router-dom";
const LoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const toast = useToast();

  const handleLogin = async () => {
    try {
      const res = await fetch("/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        toast({ title: "Error", description: data.message, status: "error" });

      } else {
        toast({ title: "Success", description: "Login successful", status: "success" });
        localStorage.setItem("token", data.token);
        setForm({ email: "", password: "" });
      //  Navigate("/");
      }
    } catch (error) {
      toast({ title: "Error", description: "Something went wrong", status: "error" });
    }
  };

  return (
    <Container maxW="container.sm">
      <VStack spacing={6} mt={10}>
        <Heading>Login</Heading>
        <Input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <Input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <Button colorScheme="blue" w="full" onClick={handleLogin}>
          Login
        </Button>
      </VStack>
    </Container>
  );
};

export default LoginPage;
