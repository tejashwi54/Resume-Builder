import {
  Box,
  chakra,
  Flex,
  SimpleGrid,
  useColorModeValue,
} from "@chakra-ui/react";
import { Helmet } from "react-helmet";

const testimonials = [
  {
    name: "Tejashwi Bharti",
    role: "Software Developer",
    content:
      "Resume Builder makes creating professional resumes simple, fast, and customizable. I loved how easy it was to get a clean, job-ready CV in minutes!",
  },
];

function TestimonialCard({ name, role, content }) {
  return (
    <Flex
      direction="column"
      bg={useColorModeValue("white", "gray.800")}
      boxShadow="md"
      rounded="lg"
      p={8}
      textAlign="center"
      maxW="lg"
      mx="auto"
      border="1px solid"
      borderColor={useColorModeValue("gray.100", "gray.700")}
    >
      <chakra.p
        color={useColorModeValue("gray.600", "gray.300")}
        fontSize="md"
        mb={6}
      >
        {content}
      </chakra.p>
      <chakra.p
        fontWeight="bold"
        fontSize="lg"
        color={useColorModeValue("gray.800", "white")}
      >
        {name}
      </chakra.p>
      <chakra.span
        fontSize="sm"
        fontWeight="medium"
        color={useColorModeValue("teal.600", "teal.300")}
      >
        {role}
      </chakra.span>
    </Flex>
  );
}

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us - Resume Builder</title>
        <meta
          name="description"
          content="Learn more about Resume Builder and our mission to provide easy-to-use tools for creating professional resumes."
        />
        <meta name="author" content="Tejashwi Bharti" />
        <meta property="og:title" content="About Us - Resume Builder" />
        <meta
          property="og:description"
          content="Learn more about Resume Builder and its mission to provide simple, professional resume-building tools."
        />
        <meta
          property="og:url"
          content="https://quick-resume.netlify.app/about"
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <Flex direction="column" textAlign="center" py={12} px={6}>
        <Box maxW="3xl" mx="auto">
          <chakra.h3
            fontWeight="bold"
            fontSize="sm"
            textTransform="uppercase"
            color="#38B2AC"
            letterSpacing="wide"
          >
            Why people love us
          </chakra.h3>
          <chakra.h1
            mt={3}
            mb={4}
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight="extrabold"
            color={useColorModeValue("gray.800", "white")}
          >
            Resume Builder
          </chakra.h1>
          <chakra.p
            fontSize="lg"
            color={useColorModeValue("gray.600", "gray.400")}
          >
            Build the resume that gets you hired — fast, simple, and effective.
          </chakra.p>
        </Box>

        <SimpleGrid columns={{ base: 1 }} spacing={12} mt={16}>
          {testimonials.map((t, idx) => (
            <TestimonialCard key={idx} {...t} />
          ))}
        </SimpleGrid>
      </Flex>
    </>
  );
}
