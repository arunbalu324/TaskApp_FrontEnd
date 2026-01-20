import React, { useState, useEffect } from 'react';
import { Box, Container, Heading, Button, useToast, Flex, Badge, Text } from '@chakra-ui/react';
import axios from 'axios';
import UserList from './components/UserList';
import SearchBar from './components/SearchBar';
import AddUserModal from './components/AddUserModal';
import RefreshIcon from './components/icons/RefreshIcon';
import AddUserIcon from './components/icons/AddUserIcon';

const API_URL = 'https://dummyjson.com/users';

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toast = useToast();

  // Fetch users from API and merge with static users
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL);
      const fetchedUsers = response.data.users || [];
      
      // Load static users from localStorage
      let staticUsers = [];
      try {
        const storedUsers = localStorage.getItem('staticUsers');
        if (storedUsers) {
          staticUsers = JSON.parse(storedUsers);
        }
      } catch (error) {
        console.error('Error loading from localStorage:', error);
      }
      
      // Merge API users with static users (static users at top)
      const mergedUsers = [...staticUsers, ...fetchedUsers];
      setUsers(mergedUsers);
      setFilteredUsers(mergedUsers);
      
      toast({
        title: 'Users loaded successfully',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (err) {
      // If API fails, still show static users
      let staticUsers = [];
      try {
        const storedUsers = localStorage.getItem('staticUsers');
        if (storedUsers) {
          staticUsers = JSON.parse(storedUsers);
          setUsers(staticUsers);
          setFilteredUsers(staticUsers);
        }
      } catch (error) {
        console.error('Error loading from localStorage:', error);
      }
      
      setError(err.message);
      toast({
        title: 'Error loading users',
        description: err.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  // Load users from localStorage on mount
  useEffect(() => {
    const loadStaticUsers = () => {
      try {
        const storedUsers = localStorage.getItem('staticUsers');
        if (storedUsers) {
          return JSON.parse(storedUsers);
        }
      } catch (error) {
        console.error('Error loading from localStorage:', error);
      }
      return [];
    };

    const staticUsers = loadStaticUsers();
    
    // Fetch from API and merge with static users
    const fetchAndMerge = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(API_URL);
        const fetchedUsers = response.data.users || [];
        
        // Merge API users with static users from localStorage (static users at top)
        const mergedUsers = [...staticUsers, ...fetchedUsers];
        setUsers(mergedUsers);
        setFilteredUsers(mergedUsers);
        
        toast({
          title: 'Users loaded successfully',
          status: 'success',
          duration: 2000,
          isClosable: true,
        });
      } catch (err) {
        // If API fails, still show static users
        if (staticUsers.length > 0) {
          setUsers(staticUsers);
          setFilteredUsers(staticUsers);
        }
        setError(err.message);
        toast({
          title: 'Error loading users',
          description: err.message,
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAndMerge();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filter users based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredUsers(users);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = users.filter((user) => {
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
      const companyName = (user.company?.name || '').toLowerCase();
      const role = (user.company?.department || user.role || '').toLowerCase();
      const country = (user.address?.country || '').toLowerCase();

      return (
        fullName.includes(query) ||
        companyName.includes(query) ||
        role.includes(query) ||
        country.includes(query)
      );
    });

    setFilteredUsers(filtered);
  }, [searchQuery, users]);

  // Handle opening the modal
  const openAddUserModal = () => {
    setIsModalOpen(true);
  };

  // Handle saving a new user from modal
  const handleSaveUser = (newUser) => {
    // Add to users list at the top (beginning of array)
    const updatedUsers = [newUser, ...users];
    setUsers(updatedUsers);
    
    // Update filtered users if search is empty
    if (!searchQuery.trim()) {
      setFilteredUsers(updatedUsers);
    } else {
      // Re-apply search filter
      const query = searchQuery.toLowerCase();
      const filtered = updatedUsers.filter((user) => {
        const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
        const companyName = (user.company?.name || '').toLowerCase();
        const role = (user.company?.department || user.role || '').toLowerCase();
        const country = (user.address?.country || '').toLowerCase();

        return (
          fullName.includes(query) ||
          companyName.includes(query) ||
          role.includes(query) ||
          country.includes(query)
        );
      });
      setFilteredUsers(filtered);
    }
  };

  // Delete a user
  const deleteUser = (userId) => {
    const updatedUsers = users.filter((user) => user.id !== userId);
    setUsers(updatedUsers);
    
    // Update filtered users
    if (!searchQuery.trim()) {
      setFilteredUsers(updatedUsers);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = updatedUsers.filter((user) => {
        const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
        const companyName = (user.company?.name || '').toLowerCase();
        const role = (user.company?.department || user.role || '').toLowerCase();
        const country = (user.address?.country || '').toLowerCase();

        return (
          fullName.includes(query) ||
          companyName.includes(query) ||
          role.includes(query) ||
          country.includes(query)
        );
      });
      setFilteredUsers(filtered);
    }
    
    // Update localStorage - remove deleted user from static users
    try {
      const storedUsers = localStorage.getItem('staticUsers');
      if (storedUsers) {
        const staticUsers = JSON.parse(storedUsers);
        const updatedStaticUsers = staticUsers.filter((user) => user.id !== userId);
        localStorage.setItem('staticUsers', JSON.stringify(updatedStaticUsers));
      }
    } catch (error) {
      console.error('Error updating localStorage:', error);
    }
    
    toast({
      title: 'User deleted',
      description: 'User removed from the list',
      status: 'info',
      duration: 2000,
      isClosable: true,
    });
  };

  return (
    <Box
      minH="100vh"
      bgGradient="linear(to-br, blue.50, purple.50, pink.50)"
      py={8}
    >
      <Container maxW="container.xl">
        <Box
          bg="white"
          borderRadius="2xl"
          boxShadow="2xl"
          p={8}
          mb={8}
        >
          <Flex direction="column" align="center" mb={6}>
            <Heading
              as="h1"
              size="xl"
              mb={2}
              bgGradient="linear(to-r, blue.600, purple.600, pink.600)"
              bgClip="text"
              fontWeight="bold"
            >
              👥 User Management
            </Heading>
            <Badge colorScheme="purple" fontSize="md" px={3} py={1} borderRadius="full">
              {filteredUsers.length} {filteredUsers.length === 1 ? 'User' : 'Users'}
            </Badge>
          </Flex>

          <Flex
            direction={{ base: 'column', md: 'row' }}
            gap={4}
            mb={6}
            justify="center"
            align="center"
          >
            <Button
              colorScheme="blue"
              onClick={fetchUsers}
              isLoading={loading}
              loadingText="Refreshing..."
              size="lg"
              borderRadius="xl"
              boxShadow="md"
              _hover={{
                transform: 'translateY(-2px)',
                boxShadow: 'lg',
              }}
              transition="all 0.2s"
              leftIcon={<RefreshIcon isLoading={loading} />}
            >
              Refresh Users
            </Button>
            <Button
              colorScheme="blue"
              onClick={openAddUserModal}
              size="lg"
              borderRadius="xl"
              boxShadow="md"
              _hover={{
                transform: 'translateY(-2px)',
                boxShadow: 'lg',
              }}
              transition="all 0.2s"
              leftIcon={<AddUserIcon />}
            >
              Add Static User
            </Button>
          </Flex>

          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        </Box>

        <UserList
          users={filteredUsers}
          loading={loading}
          error={error}
          onDelete={deleteUser}
        />

        <AddUserModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveUser}
        />
      </Container>
    </Box>
  );
}

export default App;
