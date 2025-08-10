import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.
  return (
    <VStack
      spacing={4}
      align="stretch"
      bg="white"
      borderRadius="lg"
      boxShadow="lg"
      overflow="hidden"
      transition="transform 0.2s"
      _hover={{ transform: "scale(1.02)", cursor: "pointer" }}
    >
      <Image src={imageSrc} alt={title} height="200px" objectFit="cover" />
      <VStack align="start" spacing={3} p={4}>
        <Heading as="h3" size="md" color="black">
          {title}
        </Heading>
        <Text color="gray.600">{description}</Text>
        <HStack color="green.800" fontWeight="semibold">
          <Text>See more</Text>
          <FontAwesomeIcon icon={faArrowRight} size="sm" />
        </HStack>
      </VStack>
    </VStack>
  );
};

export default Card;
