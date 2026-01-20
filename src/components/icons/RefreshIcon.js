import React from 'react';
import { Box } from '@chakra-ui/react';

const RefreshIcon = ({ isLoading, ...props }) => {
  return (
    <Box
      as="svg"
      width="20px"
      height="20px"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      display="inline-block"
      style={{
        animation: isLoading ? 'spin 1s linear infinite' : 'none',
        transformOrigin: 'center',
      }}
      {...props}
    >
      <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
    </Box>
  );
};

export default RefreshIcon;
