"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Text,
  VStack,
  FormControl,
  FormLabel,
  Input,
  Button,
  useToast,
  Switch
} from "@chakra-ui/react";
import axios from "axios";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";
import Image from "next/image";

// Dynamically import ReactQuill to prevent server-side rendering issues
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import "react-quill/dist/quill.snow.css"; // Import the Quill CSS

// Dynamic EditBlog component
const EditBlog = () => {
  const router = useRouter();
  const params = useParams();
  const [blogData, setBlogData] = useState(null);
  const [blogTitle, setBlogTitle] = useState("");
  const [blogImgURL, setBlogImgURL] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogActive, setBlogActive] = useState(true);
  const [author, setAuthor] = useState("");
  const [errors, setErrors] = useState({});
  const toast = useToast();

  useEffect(() => {
    getBlogData(params?.id);
  }, [params?.id]);



  const getBlogData = async (id) => {
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["GetBlogs"],
        blogId: id
      }, {
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (response?.data?.[0]?.data?.blogs) {
        const data = response?.data?.[0]?.data?.blogs
        setBlogData(data);
        setBlogTitle(data?.[0]?.BlogTitle);
        setBlogContent(data?.[0]?.Content);
        setBlogImgURL(data?.[0]?.ImageURL);
        setAuthor(data?.[0]?.Author || "");
        setBlogActive(data?.[0]?.IsActive == 1 ? true : false);
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Error loading blog data.",
        description: "Unable to load blog details.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!blogTitle) newErrors.blogTitle = "Blog title is required.";
    if (!blogContent) newErrors.blogContent = "Blog content is required.";
    if (!blogImgURL) newErrors.blogImgURL = "Blog image is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["SaveBlogs"],
        BlogId: blogData?.[0]?.BlogID,
        BlogTitle: blogTitle,
        BlogDate: new Date(),
        Content: blogContent,
        Author: author,
        ImageURL: blogImgURL,
        isActive:blogActive ? 1 : 0
      });

      if (response) {
        toast({
          title: "Blog updated.",
          description: "Your blog has been updated successfully.",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
        // router.push("/adminpanel/blogs/viewBlogs");
      }
    } catch (error) {
      toast({
        title: "Error updating blog.",
        description: "There was an error while updating the blog.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };


  const handleBlogActiveStatus = (e)=>{
    setBlogActive(e.target.checked)
  }

  //   if (!blogData) {
  //     return (
  //       <Box p={5}>
  //         <Text>Loading blog data...</Text>
  //       </Box>
  //     );
  //   }

  return (
    <Box p={5}>
      <Text fontSize="2xl" mb={5} fontWeight="bold">
        Edit Blog
      </Text>
      <VStack spacing={4} align="stretch">
        <div style={{ display: "flex", gap: "20px" }}>
          <img src={blogData?.[0]?.ImageURL} width={500} height={300} alt="blogImage" style={{ borderRadius: "10px" }} />
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "20px" }}>
            <FormControl display='flex' alignItems='center'>
              <FormLabel htmlFor='blogActive' mb='0'>
                Blog Active
              </FormLabel>
              <Switch id='blog-active' size='md' isChecked={blogActive}  onChange={handleBlogActiveStatus}/>
            </FormControl>
            <FormControl isInvalid={!!errors.blogTitle}>
              <FormLabel>Blog Image</FormLabel>
              <Input
                type="text"
                placeholder="Paste blog image URL"
                value={blogImgURL}
                onChange={(e) => setBlogImgURL(e.target.value)}
                bg="#f7f7f7"
                borderRadius="md"
                boxShadow="md"
              />
              {errors.blogTitle && <Text color="red.500">{errors.blogImgURL}</Text>}
            </FormControl>
            <FormControl isInvalid={!!errors.blogTitle}>
              <FormLabel>Blog Title</FormLabel>
              <Input
                type="text"
                placeholder="Enter blog title"
                value={blogTitle}
                onChange={(e) => setBlogTitle(e.target.value)}
                bg="#f7f7f7"
                borderRadius="md"
                boxShadow="md"
              />
              {errors.blogTitle && <Text color="red.500">{errors.blogTitle}</Text>}
            </FormControl>
            <FormControl>
              <FormLabel>Author</FormLabel>
              <Input
                type="text"
                placeholder="Enter author name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                bg="#f7f7f7"
                borderRadius="md"
                boxShadow="md"
              />
            </FormControl>
          </div>
        </div>


        <FormControl isInvalid={!!errors.blogContent}>
          <FormLabel>Blog Content</FormLabel>
          <Box
            bg="#f7f7f7"
            borderRadius="md"
            boxShadow="md"
            overflow="hidden"
          >
            <ReactQuill
              value={blogContent}
              onChange={(value) => setBlogContent(value)}
              style={{ minHeight: "100%" }}
            />
          </Box>
          {errors.blogContent && (
            <Text color="red.500">{errors.blogContent}</Text>
          )}
        </FormControl>;



        <Button onClick={handleSubmit} colorScheme="blue" size="lg" mt={4}>
          Update Blog
        </Button>
      </VStack>
    </Box>
  );
};

export default EditBlog;
