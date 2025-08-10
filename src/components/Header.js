import React, { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faMedium,
  faStackOverflow,
} from "@fortawesome/free-brands-svg-icons";
import { Box, HStack } from "@chakra-ui/react";
import { Route, Routes,Link } from "react-router-dom";
import ProjectsSection from "./ProjectsSection";
import ContactMeSection from "./ContactMeSection";

const socials = [
  {
    icon: faEnvelope,
    url: "mailto: hello@example.com",
  },
  {
    icon: faGithub,
    url: "https://github.com",
  },
  {
    icon: faLinkedin,
    url: "https://www.linkedin.com",
  },
  {
    icon: faMedium,
    url: "https://medium.com",
  },
  {
    icon: faStackOverflow,
    url: "https://stackoverflow.com",
  },
];

const Header = () => {
  const handleClick = (anchor) => () => {
    const id = `${anchor}-section`;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      right={0}
      translateY={0}
      transitionProperty="transform"
      transitionDuration=".3s"
      transitionTimingFunction="ease-in-out"
      backgroundColor="#18181b"
    >
      <Box color="white" maxWidth="1280px" margin="0 auto">
        <HStack
          px={16}
          py={4}
          justifyContent="space-between"
          alignItems="center"
        >
          <nav>
            <HStack spacing={4}>
              <Link><FontAwesomeIcon icon={faEnvelope}/></Link>
              <Link><FontAwesomeIcon icon={faGithub}/></Link>
              <Link><FontAwesomeIcon icon={faLinkedin}/></Link>
              <Link><FontAwesomeIcon icon={faMedium}/></Link>
              <Link><FontAwesomeIcon icon={faStackOverflow}/></Link>
            </HStack>
          </nav>
          <nav>
            <HStack spacing={8}>
              <Link to="/" className="nav-item">Bio</Link>
              <Link to="/projects" className="nav-item"> Projects </Link>
              <Link to="/contact-me" className="nav-item">Contact Me</Link>
            </HStack>
          </nav>
        </HStack>
      </Box>
    </Box>
  );
};
export default Header;
