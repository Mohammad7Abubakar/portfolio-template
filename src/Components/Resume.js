import React from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  Stack,
  Badge,
  Icon,
  SimpleGrid,
  List,
  ListItem,
  ListIcon,
  useColorModeValue,
  Divider,
  VStack,
  Grid,
} from "@chakra-ui/react";
import {
  FaCheckCircle,
  FaEnvelope,
  FaMapMarkerAlt,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaFigma,
} from "react-icons/fa";
import {
  SiAdobexd,
  SiApollographql,
  SiCplusplus,
  SiCsharp,
  SiExpress,
  SiFramer,
  SiMongodb,
  SiNextdotjs,
} from "react-icons/si";
import { IoIosCloudyNight } from "react-icons/io";

  // Add your work history and experience here in this component.  
const ExperienceSection = () => {
  const textColor = useColorModeValue("gray.800", "whiteAlpha.900");
  const borderColor = useColorModeValue("gray.800", "gray.200");

  const experiences = [
    {
      title: "Example Application",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      techStack: [
        { name: "ReactJS", icon: FaReact },
        { name: "example", icon: FaReact },

      ],
      details:
        "Details about the project.",
    },
    {
      title: "Example Application",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      techStack: [
        { name: "ReactJS", icon: FaReact },
        { name: "example", icon: FaReact },
        { name: "example", icon: FaReact },
        { name: "Weather API", icon: IoIosCloudyNight },
      ],
      details: "Details about the project.",
    },
    
  ];

  return (
    <Box>
      <Heading as="h2" size="lg" mb={4}>
        Work Experience
      </Heading>
      <Stack spacing={6}>
        {experiences.map((exp, index) => (
          <Box
            key={index}
            py={4}
            borderRadius="lg"
            transition="all 0.3s ease"
          >
            <VStack align="start" spacing={0} width="100%">
              <Flex justify="space-between" width="100%" align="center">
                <Text fontSize="lg" fontWeight="bold" color={textColor}>
                  {exp.title}
                </Text>
                {exp.badges && (
                  <Flex wrap="wrap" justify="flex-end">
                    {exp.badges.map((badge, idx) => (
                      <Badge key={idx} colorScheme="green" mr={2} mb={2}>
                        {badge}
                      </Badge>
                    ))}
                  </Flex>
                )}
              </Flex>
              <Text fontSize="sm" color={textColor}>
                {exp.description}
              </Text>
              <Divider my={2} />
              <Text fontSize="sm" color={textColor}>
                {exp.details}
              </Text>
              <Flex wrap="wrap" mt={4}>
                {exp.techStack.map((tech, idx) => (
                  <Flex
                    key={idx}
                    align="center"
                    mr={4}
                    mt={2}
                    p={1.5}
                    border="1px solid"
                    borderColor={borderColor}
                    borderRadius="full"
                    color={textColor}
                  >
                    <Icon as={tech.icon} w={4} h={4} />{" "}
                    <Text ml={2} fontSize="xs">
                      {tech.name}
                    </Text>
                  </Flex>
                ))}
              </Flex>
            </VStack>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

const Resume = () => {
  const bg = useColorModeValue("white", "gray.800");
  const color = useColorModeValue("gray.800", "whiteAlpha.900");
  const dividerColor = useColorModeValue("gray.300", "gray.600");
  const headingColor = useColorModeValue("gray.800", "whiteAlpha.900");
  const textColor = useColorModeValue("gray.800", "whiteAlpha.900");
  const iconColor = useColorModeValue("black", "white");

  /* 
  Define skill icons
  you can use the skills from the Hero.js file, or add more skills here, pass those using props.
*/
  const skills = [
    { name: "HTML", icon: FaHtml5 },
    { name: "CSS3", icon: FaCss3Alt },
    { name: "JavaScript", icon: FaJs },
    { name: "Bootstrap", icon: FaBootstrap },
    { name: "ReactJS", icon: FaReact },
    { name: "NextJS", icon: SiNextdotjs },
    { name: "Framer", icon: SiFramer },
    { name: "C++", icon: SiCplusplus },
    { name: "C#", icon: SiCsharp },
    { name: "NodeJS", icon: FaNodeJs },
    { name: "ExpressJS", icon: SiExpress },
    { name: "MongoDB", icon: SiMongodb },
    { name: "React Native", icon: FaReact },
    { name: "Figma", icon: FaFigma },
    { name: "Adobe XD", icon: SiAdobexd },
    { name: "API Integration", icon: SiApollographql, label: "Restful API's" },
  ];

  return (
    <Box p={8} bg={bg} minH="100vh" color={color}>
      <Flex justifyContent="center" alignItems="center">
        <Box w="full" rounded="lg" textAlign="left">
          <Flex justifyContent="space-between" alignItems="center" mb={8}>
            <Box>
              <Heading
                as="h1"
                size={{ base: "lg", md: "xl" }}
                color={headingColor}
                textAlign={{ base: "center", md: "left" }}
              >
                John Doe
              </Heading>
              <Text
                fontSize="lg"
                color={color}
                textAlign={{ base: "center", md: "left" }}
              >
                UI/UX Designer | Cross-platform developer | Prompt Engineer
              </Text>
              <Divider my={"4"} color={dividerColor} />
              <Stack spacing={0}>
                <Flex alignItems="center">
                  <Icon as={FaMapMarkerAlt} mr={2} />
                  <Text>California, USA</Text>
                </Flex>

                <Flex alignItems="center">
                  <Icon as={FaEnvelope} mr={2} />
                  <Text>johndoe@example.com</Text>
                </Flex>
              </Stack>
            </Box>
          </Flex>

          <Box mb={8}>
            <Heading as="h2" size="lg" mb={4} color={headingColor}>
              Profile
            </Heading>
            <Text textAlign={"justify"}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
              justo elit, cursus vel nisl nec, consequat sagittis ligula. Nulla
              id orci consectetur, auctor nisl id, laoreet est. Donec efficitur
              euismod erat, ut pellentesque tortor consequat et. Mauris semper
              interdum nisi at tristique. Vivamus vitae consequat libero. Sed
              quis fermentum purus. Sed urna risus, tempor vel interdum eget,
              feugiat sit amet lorem. Aliquam eleifend sodales nulla non
              dapibus. Aliquam laoreet sodales tellus vel ullamcorper. Integer
              et libero elementum, semper purus sed, ultricies orci. Proin
              fringilla metus quis felis mollis, nec elementum tortor venenatis.
              Donec efficitur tellus in tellus luctus accumsan.
            </Text>
          </Box>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10} mb={8}>
            <Box>
              <Heading as="h3" size="md" mb={4} color={headingColor}>
                Education
              </Heading>
              <List spacing={3} textAlign={"justify"}>
                <ListItem>
                  <ListIcon as={FaCheckCircle} color="green.500" />
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  (20XX-20XX) - Graduated with 'Remarks'
                </ListItem>
                <ListItem>
                  <ListIcon as={FaCheckCircle} color="green.500" />
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. (20XX-20XX) -
                  Graduated with 'Remarks'
                </ListItem>
                <ListItem>
                  <ListIcon as={FaCheckCircle} color="green.500" />
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. (20XX-20XX) -
                  Currently pursuing my degree.
                </ListItem>
              </List>
            </Box>

            <Box>
              <Heading as="h3" size="md" mb={4} color={headingColor}>
                Courses
              </Heading>
              <List spacing={3} textAlign={"justify"}>
                <ListItem>
                  <ListIcon as={FaCheckCircle} color="green.500" />
                  Lorem ipsum dolor sit amet consectetur adipiscing
                  (Jan 2022 - Feb 2022) - Example.com
                </ListItem>
                <ListItem>
                  <ListIcon as={FaCheckCircle} color="green.500" />
                  Sed do eiusmod tempor incididunt ut labore
                  (Mar 2022) - Example.com
                </ListItem>
                <ListItem>
                  <ListIcon as={FaCheckCircle} color="green.500" />
                  Ut enim ad minim veniam quis nostrud exercitation
                  (Apr 2022 - May 2022) - Example.com
                </ListItem>
                <ListItem>
                  <ListIcon as={FaCheckCircle} color="green.500" />
                  Duis aute irure dolor in reprehenderit
                  (Jun 2022) - Example.com
                </ListItem>
                <ListItem>
                  <ListIcon as={FaCheckCircle} color="green.500" />
                  Excepteur sint occaecat cupidatat non proident
                  (Jul 2022 - Aug 2022) - Example.com
                </ListItem>
              </List>
            </Box>
          </SimpleGrid>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10} mb={8}>
            <Box>
              <Heading as="h3" size="md" mb={4} color={headingColor}>
                Skills
              </Heading>
              <Grid
                templateColumns="repeat(auto-fit, minmax(120px, 1fr))"
                gap={2}
              >
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <Box
                      key={index}
                      minWidth="120px"
                      maxWidth="200px"
                      p={4}
                      border={`1px solid`}
                      borderColor={color}
                      borderRadius="lg"
                      transition="transform 0.3s, box-shadow 0.3s"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      flexDirection="column"
                    >
                      <Flex alignItems="center" justifyContent="center">
                        <Icon size={"18"} color={iconColor} />
                        <Text
                          ml={2}
                          fontSize={"12"}
                          fontWeight={"medium"}
                          color={textColor}
                        >
                          {skill.label || skill.name}
                        </Text>
                      </Flex>
                    </Box>
                  );
                })}
              </Grid>
            </Box>

            <Box>
              <Heading as="h3" size="md" mb={4} color={headingColor}>
                Hobbies & Languages
              </Heading>
              <Text mb={2}>Hobbies</Text>
              <Text textAlign={"justify"}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Text>
              <Text mt={4} mb={2}>
                Languages
              </Text>
              <Text>English - Bilingual</Text>
              <Text>Spanish - Beginner</Text>
            </Box>
          </SimpleGrid>
        </Box>
      </Flex>
      <ExperienceSection />
    </Box>
  );
};

export default Resume;
