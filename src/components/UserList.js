import React from 'react';
import {
  Box,
  Text,
  Spinner,
  Alert,
  AlertIcon,
  VStack,
  HStack,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Button,
  Badge,
  useColorModeValue,
} from '@chakra-ui/react';

const UserList = ({ users, loading, error, onDelete }) => {
  const headerBg = useColorModeValue('blue.500', 'blue.600');
  const rowHoverBg = useColorModeValue('gray.50', 'gray.700');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  if (loading) {
    return (
      <Box
        textAlign="center"
        py={20}
        bg="white"
        borderRadius="2xl"
        boxShadow="lg"
      >
        <VStack spacing={4}>
          <Spinner
            thickness="4px"
            speed="0.65s"
            emptyColor="gray.200"
            color="blue.500"
            size="xl"
          />
          <Text fontSize="lg" color="gray.600" fontWeight="medium">
            Loading users...
          </Text>
        </VStack>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert
        status="error"
        borderRadius="xl"
        variant="left-accent"
        fontSize="md"
      >
        <AlertIcon />
        <Box>
          <Text fontWeight="bold">Error loading users</Text>
          <Text fontSize="sm">{error}</Text>
        </Box>
      </Alert>
    );
  }

  if (users.length === 0) {
    return (
      <Box
        bg="white"
        borderRadius="2xl"
        boxShadow="lg"
        p={8}
        textAlign="center"
      >
        <Text fontSize="6xl" mb={4}>🔍</Text>
        <Text fontSize="xl" fontWeight="semibold" color="gray.700" mb={2}>
          No users found
        </Text>
        <Text fontSize="md" color="gray.500">
          Try adjusting your search query or refresh the list
        </Text>
      </Box>
    );
  }

  return (
    <Box
      bg="white"
      borderRadius="2xl"
      boxShadow="lg"
      overflow="hidden"
      overflowX="auto"
    >
      <Table variant="simple" size="md">
        <Thead>
          <Tr bg={headerBg}>
            <Th color="white" fontSize="sm" fontWeight="bold" py={4} px={6}>
              Full Name
            </Th>
            <Th color="white" fontSize="sm" fontWeight="bold" py={4} px={6}>
              Company Name
            </Th>
            <Th color="white" fontSize="sm" fontWeight="bold" py={4} px={6}>
              Role
            </Th>
            <Th color="white" fontSize="sm" fontWeight="bold" py={4} px={6}>
              Country
            </Th>
            <Th color="white" fontSize="sm" fontWeight="bold" py={4} px={6} textAlign="center">
              Actions
            </Th>
          </Tr>
        </Thead>
        <Tbody>
          {users.map((user, index) => {
            const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim();
            const companyName = user.company?.name || 'N/A';
            const role = user.company?.department || user.role || 'N/A';
            const country = user.address?.country || 'N/A';
            
            // Generate a color based on user ID for variety
            const colors = ['blue', 'purple', 'pink', 'teal', 'orange', 'cyan'];
            const colorScheme = colors[user.id % colors.length];

            return (
              <Tr
                key={user.id}
                _hover={{ bg: rowHoverBg }}
                transition="background 0.2s"
                borderBottom={`1px solid ${borderColor}`}
              >
                <Td px={6} py={4}>
                  <Text fontWeight="semibold" color="gray.700" fontSize="md">
                    {fullName || 'Unknown User'}
                  </Text>
                </Td>
                <Td px={6} py={4}>
                  <Text color="gray.600" fontSize="sm">
                    {companyName}
                  </Text>
                </Td>
                <Td px={6} py={4}>
                  <Badge
                    colorScheme={colorScheme}
                    variant="subtle"
                    fontSize="xs"
                    px={3}
                    py={1}
                    borderRadius="full"
                  >
                    {role}
                  </Badge>
                </Td>
                <Td px={6} py={4}>
                  <HStack>
                    <Text color="gray.600" fontSize="sm">
                      {country}
                    </Text>
                    <Badge
                      colorScheme={colorScheme}
                      borderRadius="full"
                      px={2}
                      py={0.5}
                      fontSize="xs"
                    >
                      {country.substring(0, 3).toUpperCase()}
                    </Badge>
                  </HStack>
                </Td>
                <Td px={6} py={4} textAlign="center">
                  <Button
                    colorScheme="red"
                    variant="solid"
                    size="sm"
                    onClick={() => onDelete(user.id)}
                    borderRadius="md"
                    fontWeight="semibold"
                    _hover={{
                      transform: 'scale(1.05)',
                      boxShadow: 'md',
                    }}
                    transition="all 0.2s"
                  >
                    🗑️ Delete
                  </Button>
                </Td>
              </Tr>
            );
          })}
        </Tbody>
      </Table>
    </Box>
  );
};

export default UserList;
