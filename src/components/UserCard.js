import React from 'react';
import {
  Box,
  Heading,
  Text,
  Button,
  VStack,
  Divider,
  Badge,
  HStack,
  Flex,
} from '@chakra-ui/react';

const UserCard = ({ user, onDelete }) => {
  const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim();
  const companyName = user.company?.name || 'N/A';
  const role = user.company?.department || user.role || 'N/A';
  const country = user.address?.country || 'N/A';

  // Generate a color based on user ID for variety
  const colors = ['blue', 'purple', 'pink', 'teal', 'orange', 'cyan'];
  const colorScheme = colors[user.id % colors.length];

  return (
    <Box
      borderRadius="xl"
      overflow="hidden"
      bg="white"
      boxShadow="lg"
      _hover={{
        transform: 'translateY(-4px)',
        boxShadow: '2xl',
      }}
      transition="all 0.3s ease"
      position="relative"
      borderTop="4px solid"
      borderTopColor={`${colorScheme}.400`}
    >
      <Box
        bgGradient={`linear(to-r, ${colorScheme}.50, ${colorScheme}.100)`}
        p={6}
        pb={4}
      >
        <Flex justify="space-between" align="start" mb={2}>
          <Heading
            size="lg"
            fontWeight="bold"
            color={`${colorScheme}.700`}
            noOfLines={1}
          >
            {fullName || 'Unknown User'}
          </Heading>
          <Badge
            colorScheme={colorScheme}
            borderRadius="full"
            px={2}
            py={1}
            fontSize="xs"
          >
            {country.substring(0, 3).toUpperCase()}
          </Badge>
        </Flex>
      </Box>

      <Box p={6} pt={4}>
        <VStack align="stretch" spacing={4}>
          <Box>
            <HStack mb={1}>
              <Text fontSize="xs" color="gray.500" fontWeight="semibold" textTransform="uppercase">
                🏢 Company
              </Text>
            </HStack>
            <Text
              fontSize="md"
              fontWeight="semibold"
              color="gray.700"
              noOfLines={1}
            >
              {companyName}
            </Text>
          </Box>

          <Divider borderColor="gray.200" />

          <Box>
            <HStack mb={1}>
              <Text fontSize="xs" color="gray.500" fontWeight="semibold" textTransform="uppercase">
                💼 Role
              </Text>
            </HStack>
            <Badge
              colorScheme={colorScheme}
              variant="subtle"
              fontSize="sm"
              px={2}
              py={1}
              borderRadius="md"
            >
              {role}
            </Badge>
          </Box>

          <Divider borderColor="gray.200" />

          <Box>
            <HStack mb={1}>
              <Text fontSize="xs" color="gray.500" fontWeight="semibold" textTransform="uppercase">
                🌍 Country
              </Text>
            </HStack>
            <Text
              fontSize="md"
              fontWeight="medium"
              color="gray.700"
            >
              {country}
            </Text>
          </Box>

          <Box pt={2}>
            <Button
              colorScheme="red"
              variant="solid"
              size="md"
              width="100%"
              onClick={() => onDelete(user.id)}
              borderRadius="lg"
              fontWeight="semibold"
              _hover={{
                transform: 'scale(1.02)',
                boxShadow: 'md',
              }}
              transition="all 0.2s"
            >
              🗑️ Delete User
            </Button>
          </Box>
        </VStack>
      </Box>
    </Box>
  );
};

export default UserCard;
