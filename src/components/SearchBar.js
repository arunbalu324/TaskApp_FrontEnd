import React from 'react';
import { Box, Input, InputGroup, InputLeftElement, Text } from '@chakra-ui/react';

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <Box>
      <InputGroup size="lg">
        <InputLeftElement pointerEvents="none" h="full">
          <Text fontSize="xl" color="gray.400">🔍</Text>
        </InputLeftElement>
        <Input
          placeholder="Search by name, company, role, or country..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="lg"
          borderRadius="xl"
          bg="gray.50"
          border="2px"
          borderColor="gray.200"
          _hover={{
            borderColor: 'blue.300',
            bg: 'white',
          }}
          _focus={{
            borderColor: 'blue.500',
            bg: 'white',
            boxShadow: '0 0 0 1px var(--chakra-colors-blue-500)',
          }}
          transition="all 0.2s"
          fontSize="md"
        />
      </InputGroup>
    </Box>
  );
};

export default SearchBar;
