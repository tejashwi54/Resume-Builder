import {
  Box,
  Flex,
  HStack,
  IconButton,
  useDisclosure,
  Stack,
  Image,
  Text,
  useColorMode,
} from '@chakra-ui/react';
import { HamburgerIcon, CloseIcon, MoonIcon, SunIcon } from '@chakra-ui/icons';
import { Link as ReachLink } from 'react-router-dom';
import logo from './../../Assets/logo.png';

export default function Navbar() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box bg={"#38B2AC"} px={4} shadow="sm">
      <Flex h={16} alignItems={'center'} justifyContent={'space-between'}>
        
        {/* Logo + App Name */}
        <HStack spacing={3}>
          <Image src={logo} alt="Logo" height="40px" />
          <Text fontSize="xl" fontWeight="bold" color="white">
            Resume Builder
          </Text>
        </HStack>

        {/* Desktop Menu */}
        <HStack
          as={'nav'}
          spacing={{ base: 8, md: 16 }}
          display={{ base: 'none', md: 'flex' }}
          position="absolute"
          left="50%"
          transform="translateX(-50%)"
        >
          <ReachLink
            px={2}
            py={1}
            rounded={'md'}
            style={{ color: "white" }}
            _hover={{ textDecoration: 'none', bg: "teal.600" }}
            to={'/'}
          >
            Home
          </ReachLink>
          <ReachLink
            px={2}
            py={1}
            rounded={'md'}
            style={{ color: "white" }}
            _hover={{ textDecoration: 'none', bg: "teal.600" }}
            to={'/about'}
          >
            About
          </ReachLink>
        </HStack>

        {/* Right Side: Dark Mode Toggle + Mobile Menu */}
        <HStack spacing={4}>
          {/* Dark Mode Button */}
          <IconButton
            aria-label="Toggle Dark Mode"
            onClick={toggleColorMode}
            icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
            color="white"
            bg="transparent"
            _hover={{ bg: "teal.600" }}
          />

          {/* Mobile Menu Button */}
          <IconButton
            size={'md'}
            icon={isOpen ? <CloseIcon /> : <HamburgerIcon />}
            aria-label={'Open Menu'}
            display={{ md: 'none' }}
            color="white"
            bg="transparent"
            _hover={{ bg: "teal.600" }}
            onClick={isOpen ? onClose : onOpen}
          />
        </HStack>
      </Flex>

      {/* Mobile Menu */}
      {isOpen ? (
        <Box pb={4} display={{ md: 'none' }}>
          <Stack as={'nav'} spacing={4}>
            <ReachLink style={{ color: "white" }} to={'/'}>Home</ReachLink>
            <ReachLink style={{ color: "white" }} to={'/about'}>About</ReachLink>
          </Stack>
        </Box>
      ) : null}
    </Box>
  );
}
