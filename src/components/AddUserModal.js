import React, { useState } from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  useToast,
  VStack,
} from '@chakra-ui/react';

const AddUserModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    role: '',
    country: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToast();

  const roles = [
    'Software Engineer',
    'Product Manager',
    'Designer',
    'Developer',
    'Manager',
    'Analyst',
    'Consultant',
    'Director',
    'Executive',
    'Other',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    // Validation
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Please enter both first name and last name',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!formData.companyName.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Please enter company name',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!formData.role) {
      toast({
        title: 'Validation Error',
        description: 'Please select a role',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!formData.country.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Please enter country',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsSubmitting(true);

    // Create user object
    const newUser = {
      id: Date.now(), // Unique ID
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      company: {
        name: formData.companyName.trim(),
        department: formData.role,
      },
      address: {
        country: formData.country.trim(),
      },
      role: formData.role,
    };

    // Save to localStorage
    try {
      const storedUsers = localStorage.getItem('staticUsers');
      const staticUsers = storedUsers ? JSON.parse(storedUsers) : [];
      staticUsers.push(newUser);
      localStorage.setItem('staticUsers', JSON.stringify(staticUsers));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }

    // Call onSave callback
    onSave(newUser);

    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      companyName: '',
      role: '',
      country: '',
    });

    setIsSubmitting(false);
    onClose();

    toast({
      title: 'User Added',
      description: 'User has been successfully added to the list',
      status: 'success',
      duration: 2000,
      isClosable: true,
    });
  };

  const handleClose = () => {
    setFormData({
      firstName: '',
      lastName: '',
      companyName: '',
      role: '',
      country: '',
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="md" isCentered>
      <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(10px)" />
      <ModalContent borderRadius="xl">
        <ModalHeader
          bgGradient="linear(to-r, blue.500, purple.500)"
          color="white"
          borderRadius="xl"
          borderBottomLeftRadius="0"
          borderBottomRightRadius="0"
        >
          Add New User
        </ModalHeader>
        <ModalCloseButton color="white" />
        <ModalBody py={6}>
          <VStack spacing={4}>
            <FormControl isRequired>
              <FormLabel fontWeight="semibold">First Name</FormLabel>
              <Input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                borderRadius="md"
                focusBorderColor="blue.500"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel fontWeight="semibold">Last Name</FormLabel>
              <Input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                borderRadius="md"
                focusBorderColor="blue.500"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel fontWeight="semibold">Company Name</FormLabel>
              <Input
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Enter company name"
                borderRadius="md"
                focusBorderColor="blue.500"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel fontWeight="semibold">Role</FormLabel>
              <Select
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Select a role"
                borderRadius="md"
                focusBorderColor="blue.500"
              >
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </Select>
            </FormControl>

            <FormControl isRequired>
              <FormLabel fontWeight="semibold">Country</FormLabel>
              <Input
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Enter country"
                borderRadius="md"
                focusBorderColor="blue.500"
              />
            </FormControl>
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button
            variant="ghost"
            mr={3}
            onClick={handleClose}
            borderRadius="md"
          >
            Cancel
          </Button>
          <Button
            colorScheme="blue"
            onClick={handleSave}
            isLoading={isSubmitting}
            loadingText="Saving..."
            borderRadius="md"
            _hover={{
              transform: 'translateY(-1px)',
              boxShadow: 'md',
            }}
            transition="all 0.2s"
          >
            Save User
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AddUserModal;
