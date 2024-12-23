"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Flex,
  Text,
  VStack,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  useToast,
  Image,
  Stack
} from "@chakra-ui/react";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import dynamic from "next/dynamic"; // Import dynamic from next/dynamic

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

// Dynamically import ReactQuill to prevent server-side rendering issues
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import "react-quill/dist/quill.snow.css"; // Import the Quill CSS

const Blogs = () => {
  const [activeSection, setActiveSection] = useState("viewBlogs");



  const renderContent = () => {
    switch (activeSection) {
      case "addBlogs":
        return <AddBlogForm />;
      case "viewBlogs":
        return <ViewBlogsList />;
      default:
        return <AddBlogForm />;
    }
  };

  return (
    <Flex height={"100vh"} overflow={"scroll"}>
      <Box width="250px" bg="#f4f4f4" padding={4} boxShadow="lg" position={"sticky"} top={"0px"}>
        <Text fontSize="xl" fontWeight="bold" mb={4}>
          Manage Blogs
        </Text>
        <VStack align="start" >
          <Button
            width="100%"
            variant={activeSection === "addBlogs" ? "solid" : "ghost"}
            onClick={() => setActiveSection("addBlogs")}
          >
            Add New Blog
          </Button>
          <Button
            width="100%"
            variant={activeSection === "viewBlogs" ? "solid" : "ghost"}
            onClick={() => setActiveSection("viewBlogs")}
          >
            View Blogs
          </Button>
        </VStack>
      </Box>
      <Box
        flex="1"
        padding={5}
        bg="#fff"
        justifyContent="flex-start"
      >
        {renderContent()}
      </Box>
    </Flex>
  );
};

const AddBlogForm = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [blogDate, setBlogDate] = useState(new Date());
  const [blogTitle, setBlogTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [blogContent, setBlogContent] = useState(""); // Change to hold rich text
  const [errors, setErrors] = useState({});
  const toast = useToast();

  const validateForm = () => {
    const newErrors = {};
    if (!blogTitle) newErrors.blogTitle = "Blog title is required.";
    if (!blogContent) newErrors.blogContent = "Blog content is required.";
    if (!imageUrl) newErrors.imageUrl = "Image URL is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if no errors
  };

  const handleSubmit = async () => {
    if (!validateForm()) return; // Validate before submitting

    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["SaveBlogs"],
        ImageURL: imageUrl,
        BlogDate: blogDate,
        BlogTitle: blogTitle,
        Content: blogContent,
        Author: author,
      });

      if (response) {
        toast({
          title: "Blog added.",
          description: "Your blog has been added successfully.",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
        // Reset the form after successful submission
        setImageUrl("");
        setBlogDate(new Date());
        setBlogTitle("");
        setBlogContent(""); // Reset rich text content
        setAuthor("");
        setErrors({}); // Reset errors
      }
    } catch (error) {
      toast({
        title: "Error adding blog.",
        description: "There was an error while adding your blog.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <Box>
      <Text fontSize="2xl" mb={5} fontWeight="bold">
        Add Blog
      </Text>
      <VStack spacing={4} align="stretch">
        <FormControl isInvalid={!!errors.imageUrl}>
          <FormLabel>Image URL</FormLabel>
          <Input
            type="text"
            placeholder="Enter image URL"
            value={imageUrl}
            onChange={(e) => {
              setImageUrl(e.target.value);
              setErrors((prev) => ({ ...prev, imageUrl: undefined })); // Clear error on change
            }}
            bg="#f7f7f7"
            borderRadius="md"
            boxShadow="md"
          />
          {errors.imageUrl && <Text color="red.500">{errors.imageUrl}</Text>}
        </FormControl>

        <FormControl>
          <FormLabel>Date</FormLabel>
          <DatePicker
            selected={blogDate}
            onChange={(date) => setBlogDate(date)}
            dateFormat="yyyy/MM/dd"
            customInput={
              <Input
                placeholder="Select date"
                bg="#f7f7f7"
                borderRadius="md"
                boxShadow="md"
              />
            }
          />
        </FormControl>

        <FormControl isInvalid={!!errors.blogTitle}>
          <FormLabel>Blog Title</FormLabel>
          <Input
            type="text"
            placeholder="Enter blog title"
            value={blogTitle}
            onChange={(e) => {
              setBlogTitle(e.target.value);
              setErrors((prev) => ({ ...prev, blogTitle: undefined })); // Clear error on change
            }}
            bg="#f7f7f7"
            borderRadius="md"
            boxShadow="md"
          />
          {errors.blogTitle && <Text color="red.500">{errors.blogTitle}</Text>}
        </FormControl>

        <FormControl isInvalid={!!errors.author}>
          <FormLabel>Author name</FormLabel>
          <Input
            type="text"
            placeholder="Enter Author's name"
            value={author}
            onChange={(e) => {
              setAuthor(e.target.value);
              setErrors((prev) => ({ ...prev, author: undefined })); // Clear error on change
            }}
            bg="#f7f7f7"
            borderRadius="md"
            boxShadow="md"
          />
          {errors.author && <Text color="red.500">{errors.author}</Text>}
        </FormControl>

        <FormControl isInvalid={!!errors.blogContent}>
          <FormLabel>Blog Content</FormLabel>
          <ReactQuill
            value={blogContent} // Set the value to the rich text state
            onChange={setBlogContent} // Handle change
            modules={{
              toolbar: [
                [{ header: [1, 2, false] }],
                ["bold", "italic", "underline"],
                ["link", "image"],
                ["clean"], // remove formatting button
              ],
            }}
            style={{
              // minHeight: "200px",
              background: "#f7f7f7",
              borderRadius: "md",
            }} // Custom styles
          />
          {errors.blogContent && (
            <Text color="red.500">{errors.blogContent}</Text>
          )}
        </FormControl>

        <Button
          onClick={handleSubmit}
          colorScheme="blue"
          size="lg"
          mt={4}
          boxShadow="md"
        >
          Add New Blog
        </Button>
      </VStack>
    </Box>
  );
};

const ViewBlogsList = () => {
  const [blogsList, setBlogsList] = useState([]);

  const router = useRouter()


  const getBlogs = async () => {
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["GetBlogs"],
      });
      if (response?.data?.[0]?.data?.blogs) {
        const data = response?.data?.[0]?.data?.blogs;
        setBlogsList(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getBlogs();
  }, []);

  return (
    <Box p={5} height={"100%"}>
      <Text fontSize="2xl" mb={5} fontWeight="bold">
        Blog List
      </Text>
      {blogsList.length === 0 ? (
        <Text>No blogs available at the moment.</Text>
      ) : (
        <VStack spacing={5}>
          {blogsList.map((blog) => (
            <Box
              key={blog.BlogID}
              p={4}
              borderWidth={1}
              borderRadius="md"
              backgroundColor={blog?.IsActive ? "#00ff000d":"#ff00000d"}
              boxShadow="md"
              cursor={"pointer"}
              w="100%"
              onClick={() => router.push('/adminpanel/blogs/' + blog.BlogID)}
            >
              <Flex direction="row" align="space-between" gap={"10px"}>
                <Image
                  src={blog.ImageURL}
                  alt={blog.BlogTitle}
                  boxSize="200px"
                  objectFit="cover"
                  borderRadius="md"
                />
                <Box flexDirection={"column"}>
                  <Text fontSize="xl" fontWeight="bold" color={"darkBlue"}>
                    {blog.BlogTitle}
                  </Text>
                  <Text color="gray.600" fontSize="sm">
                    {new Date(blog.BlogDate).toLocaleDateString()} by{" "}
                    {blog.Author || "Unknown"}
                  </Text>
                  <Text mt={3} noOfLines={3}>
                    {blog.Content}
                  </Text>
                  {/* <Button mt={3} colorScheme="blue" size="sm">
                    Edit
                  </Button> */}
                </Box>
              </Flex>
            </Box>
          ))}
        </VStack>
      )}
    </Box>
  );
};


export default Blogs;
