import React, { useEffect, useState } from "react";
import {
  Box,
  Heading,
  Stack,
  Image,
  Text,
  Grid,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  useColorModeValue,
  Badge,
  Flex,
  Divider,
  HStack,
  ModalFooter,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { chakra } from "@chakra-ui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/swiper-bundle.css";
import { FaFigma, FaReact } from "react-icons/fa";
import { SiStyledcomponents, SiAdobexd, SiTailwindcss } from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import LottieLoader from "../Animations/LottieLoader";
import projectImage1 from "../images/project-cover.jpg";
import Gallery from "./PromptGallery";

// Create an icon mapping
const iconMapping = {
  FaFigma: FaFigma,
  FaReact: FaReact,
  RiTailwindCssFill: SiTailwindcss,
  SiStyledcomponents: SiStyledcomponents,
  TbBrandFramerMotion: TbBrandFramerMotion,
  SiAdobexd: SiAdobexd,
  // Add any other icons you need here
};

const getIconComponent = (iconName) => {
  const IconComponent = iconMapping[iconName];
  return IconComponent ? <IconComponent /> : null;
};

const MotionBox = chakra(motion.div);

const ProjectModal = ({
  isOpen,
  onClose,
  project,
  currentIndex,
  setCurrentIndex,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size={{ base: "xs", sm: "md", md: "4xl" }}
      isCentered
    >
      <ModalOverlay />
      <ModalContent
        maxH={{ base: "60vh", md: "80vh" }}
        overflow="hidden"
        borderRadius="lg"
      >
        <ModalHeader>
          <Heading size={{ base: "md", md: "lg" }} fontWeight="extrabold">
            {project.title}
          </Heading>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody overflowY="auto" position="relative">
          <Text>{project.modalDescription}</Text>

          {/* Swiper Carousel */}
          <Box
            position="relative"
            width={"100%"}
            height={{ base: "300px", md: "auto" }}
            overflow="hidden"
          >
            <Swiper
              modules={[Navigation, Pagination]}
              navigation
              pagination={{ clickable: true }}
              spaceBetween={30}
              onSlideChange={(swiper) => setCurrentIndex(swiper.activeIndex)}
              initialSlide={currentIndex}
              style={{ height: "100%" }}
            >
              {project.modalImages.map((image, index) => (
                <SwiperSlide key={index}>
                  <Box
                    as="img"
                    src={image}
                    alt={`${project.title} - ${index + 1}`}
                    objectFit={{ base: "contain", md: "cover" }}
                    width="100%"
                    height="100%"
                    borderRadius="lg"
                    bg="transparent"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
          <Box mt={"6"}>
            <Text fontWeight="bold" mb={2}>
              Tools/Technologies Used:
            </Text>
            <HStack wrap="wrap" spacing={4}>
              {project.techStack.map((tech, index) => (
                <Badge
                  key={index}
                  display="flex"
                  alignItems="center"
                  fontSize="0.8em"
                  colorScheme="teal"
                  borderRadius="full"
                  px={3}
                  py={2}
                  mb={2}
                >
                  {getIconComponent(tech.icon)}
                  <Text ml={2}>{tech.title}</Text>
                </Badge>
              ))}
            </HStack>
          </Box>
        </ModalBody>
        <ModalFooter></ModalFooter>
      </ModalContent>
    </Modal>
  );
};

const PortfolioCard = ({ project, onClick }) => {
  const cardBg = useColorModeValue("white", "gray.800");
  const cardShadow = useColorModeValue(
    "0px 4px 20px rgba(0, 0, 0, 0.1)",
    "0px 4px 20px rgba(0, 0, 0, 0.6)"
  );
  const badgeBg = useColorModeValue(
    "linear-gradient(90deg, rgba(34,193,195,1) 0%, rgba(253,187,45,1) 100%)",
    "linear-gradient(90deg, rgba(34,193,195,1) 0%, rgba(253,45,45,1) 100%)"
  );
  const textColor = useColorModeValue("gray.800", "whiteAlpha.900");

  return (
    <MotionBox
      onClick={onClick}
      cursor="pointer"
      whileTap={{ scale: 0.95 }}
      bg={cardBg}
      borderRadius="xl"
      overflow="hidden"
      boxShadow={cardShadow}
      p={6}
      position="relative"
      transition="box-shadow 0.3s ease"
    >
      <Box borderRadius="xl" overflow="hidden" mb={4}>
        <Image
          src={project.coverImage}
          alt={project.title}
          objectFit="cover"
          w={{ base: "100%", md: "100%" }}
          h={{ base: "200px", md: "250px" }}
          borderRadius="lg"
        />
      </Box>
      <Heading
        as="h3"
        size={{ base: "md", md: "lg" }}
        fontWeight="extrabold"
        mb={2}
        color={textColor}
      >
        {project.title}
      </Heading>
      <Text fontSize="sm" color={textColor} mb={4}>
        {project.description}
      </Text>
      <Badge
        bg={badgeBg}
        color="white"
        borderRadius="full"
        px={3}
        py={1}
        fontSize="0.8em"
        textTransform="capitalize"
      >
        {project.category}
      </Badge>
    </MotionBox>
  );
};

const PortfolioSection = ({ headTitle, description, projects }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedProject, setSelectedProject] = useState(null);
  const textColor = useColorModeValue("gray.800", "whiteAlpha.900");
  const color = useColorModeValue("gray.300", "gray.600");

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setCurrentIndex(0);
    onOpen();
  };

  return (
    <Box mb={10}>
      <Flex justifyContent="space-between" alignItems="center" mb={8}>
        <Box>
          <Heading
            as="h1"
            size={{ base: "md", md: "xl" }}
            color={textColor}
            mb={2}
          >
            {headTitle}
          </Heading>
          <Text fontSize={{ base: "sm", md: "md" }} color={textColor}>
            {description}
          </Text>
          <Divider my={"4"} color={color} />
        </Box>
      </Flex>
      <Grid
        templateColumns={{
          base: "repeat(auto-fit, minmax(200px, 1fr))",
          md: "repeat(auto-fit, minmax(400px, 1fr))",
        }}
        gap={8}
      >
        {projects.map((project, index) => (
          <PortfolioCard
            key={index}
            project={project}
            onClick={() => handleProjectClick(project)}
          />
        ))}
      </Grid>
      {selectedProject && (
        <ProjectModal
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          isOpen={isOpen}
          onClose={onClose}
          project={selectedProject}
        />
      )}
    </Box>
  );
};

const PROJECTS_DATA = [
  {
    title: "Project Name 1",
    description: "Short description of the project that appears on the card",
    modalDescription:
      "Detailed description of the project that appears in the modal. You can include more information about features, challenges, and solutions.",
    category: "Web Development",
    coverImage: projectImage1,
    modalImages: [projectImage1],
    sideProject: false,
    techStack: [
      { title: "React", icon: "FaReact" },
      { title: "Tailwind", icon: "RiTailwindCssFill" },
      { title: "Framer Motion", icon: "TbBrandFramerMotion" },
    ],
  },
  {
    title: "Project Name 2",
    description: "Short description of the project that appears on the card",
    modalDescription:
      "Detailed description of the project that appears in the modal. You can include more information about features, challenges, and solutions.",
    category: "Web Development",
    coverImage: projectImage1,
    modalImages: [projectImage1],
    sideProject: false,
    techStack: [
      { title: "React", icon: "FaReact" },
      { title: "Tailwind", icon: "RiTailwindCssFill" },
      { title: "Framer Motion", icon: "TbBrandFramerMotion" },
    ],
  },
  // Add more projects as needed
];

const SIDE_PROJECTS_DATA = [
  {
    title: "Side Project 1",
    description: "Short description of the side project",
    modalDescription: "Detailed description of the side project.",
    category: "Mobile App",
    coverImage: projectImage1,
    modalImages: [projectImage1],
    sideProject: true,
    techStack: [
      { title: "Figma", icon: "FaFigma" },
      { title: "React", icon: "FaReact" },
    ],
  },
  {
    title: "Side Project 2",
    description: "Short description of the side project",
    modalDescription: "Detailed description of the side project.",
    category: "Mobile App",
    coverImage: projectImage1,
    modalImages: [projectImage1],
    sideProject: true,
    techStack: [
      { title: "Figma", icon: "FaFigma" },
      { title: "React", icon: "FaReact" },
    ],
  },
  // Add more side projects as needed
];

const Portfolio = () => {
  const [loading, setLoading] = useState(true);
  const bg = useColorModeValue("white", "gray.800");

  useEffect(() => {
    // Simulate loading to show animation for 1.5 seconds, you can change/remove the time as needed, or use data from API
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <Box
        position={{ base: "fixed", md: "absolute" }}
        top="0"
        left="0"
        right="0"
        bottom="0"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bg={bg}
      >
        <LottieLoader />
      </Box>
    );
  }

  return (
    <Stack spacing={12} p={8} bg={bg}>
      <PortfolioSection
        headTitle={"Projects"}
        description={
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        }
        projects={PROJECTS_DATA}
      />
      <PortfolioSection
        headTitle={"Other projects/Side projects"}
        description={
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        }
        projects={SIDE_PROJECTS_DATA}
      />
      <Gallery />{" "}
      {/* This component is for the gallery section, you can show whatever images you want here in a grid format*/}
    </Stack>
  );
};

export default Portfolio;
