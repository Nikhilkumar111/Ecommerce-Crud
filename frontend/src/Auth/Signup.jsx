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

const SignupPage = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const toast = useToast();

  const handleSignup = async () => {
    try {
      const res = await fetch("/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        toast({ title: "Error", description: data.message, status: "error" });
      } else {
        toast({ title: "Success", description: data.message, status: "success" });
        setForm({ name: "", email: "", password: "" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Something went wrong", status: "error" });
    }
  };

  return (
    <Container maxW="container.sm">
      <VStack spacing={6} mt={10}>
        <Heading>Sign Up</Heading>
        <Input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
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
        <Button colorScheme="blue" w="full" onClick={handleSignup}>
          Create Account
        </Button>
      </VStack>
    </Container>
  );
};

export default SignupPage;
