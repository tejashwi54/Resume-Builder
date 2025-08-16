import { Box, Text, useColorModeValue, Flex } from '@chakra-ui/react';

export default function Footer() {
  return (
    <Box
      bg={useColorModeValue('gray.50', 'gray.900')}
      color={useColorModeValue('gray.700', 'gray.200')}
      py={4}
    >
      <Flex justify="center" align="center">
        <Text textAlign="center">
          © 2025 Resume Builder. All rights reserved.
        </Text>
      </Flex>
    </Box>
  );
}
