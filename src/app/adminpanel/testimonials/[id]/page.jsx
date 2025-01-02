// "use client";
// import React, { useEffect, useState } from "react";
// import {
//     Box,
//     VStack,
//     Text,
//     FormControl,
//     FormLabel,
//     Input,
//     Textarea,
//     Button,
//     Switch,
//     useToast,
// } from "@chakra-ui/react";
// import axios from "axios";
// import { useParams } from "next/navigation";



// const EditTestimonial = ({ testimonialId, onEditComplete }) => {
//     const [author, setAuthor] = useState("");
//     const [designation, setDesignation] = useState("");
//     const [testimonialActive, setTestimonialActive] = useState(true);
//     const [content, setContent] = useState("");
//     const [title, setTitle] = useState("");
//     const [errors, setErrors] = useState({});
//     const toast = useToast();

//     const params = useParams();

//     // Fetch testimonial details by ID
//     const getTestimonialDetails = async () => {
//         try {
//             const response = await axios.post("/api/open_gate", {
//                 containerId: ["GetTestimonials"],
//                 id: params?.id,
//             });

//             if (response?.data?.[0]?.data?.testimonials) {
//                 const data = response?.data?.[0]?.data?.testimonials;
//                 setAuthor(data?.[0]?.AuthorName || "");
//                 setDesignation(data?.[0]?.AuthorDesignation || "");
//                 setContent(data?.[0]?.Description || "");
//                 setTitle(data?.[0]?.Title || "");
//                 setTestimonialActive(data?.[0]?.IsActive == 1 ? true : false);
//             }
//         } catch (error) {
//             toast({
//                 title: "Error loading testimonial.",
//                 description: "Could not fetch testimonial details.",
//                 status: "error",
//                 duration: 3000,
//                 isClosable: true,
//             });
//         }
//     };

//     // Fetch data on load
//     useEffect(() => {
//         if (params?.id) {
//             getTestimonialDetails();
//         }
//     }, [params?.id]);

//     const handleTestimonialsActive = (e)=>{
//         setTestimonialActive(e.target.checked)
//       }

//     const validateForm = () => {
//         const newErrors = {};
//         if (!author) newErrors.author = "Author name is required.";
//         if (!designation) newErrors.designation = "Designation is required.";
//         if (!content) newErrors.content = "Testimonial content is required.";
//         if (!title) newErrors.title = "Testimonial title is required.";
//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const handleUpdate = async () => {
//         if (!validateForm()) return;

//         try {
//             const response = await axios.post("/api/open_gate", {
//                 containerId: ["AddTestimonials"],
//                 id: params?.id,
//                 title,
//                 description: content,
//                 author,
//                 designation,
//                 isActive: testimonialActive ? 1 : 0
//             });

//             if (response) {
//                 toast({
//                     title: "Testimonial updated.",
//                     description: "The testimonial has been successfully updated.",
//                     status: "success",
//                     duration: 3000,
//                     isClosable: true,
//                 });
//                 // onEditComplete(); // Notify parent to refresh the testimonials list
//             }
//         } catch (error) {
//             toast({
//                 title: "Error updating testimonial.",
//                 description: "An error occurred while updating the testimonial.",
//                 status: "error",
//                 duration: 3000,
//                 isClosable: true,
//             });
//         }
//     };

//     return (
//         <Box style={{padding:"40px"}}>
//             <Text fontSize="2xl" mb={5} fontWeight="bold">
//                 Edit Testimonial
//             </Text>
//             <VStack spacing={4} align="stretch">
//             <FormControl display='flex' alignItems='center'>
//                     <FormLabel htmlFor='testimonialActive' mb='0'>
//                         Testimonial Active
//                     </FormLabel>
//                     <Switch id='testimonial-active' size='md' isChecked={testimonialActive} onChange={handleTestimonialsActive} />
//                 </FormControl>
//                 <FormControl isInvalid={!!errors.author}>
//                     <FormLabel>Author Name</FormLabel>
//                     <Input
//                         type="text"
//                         value={author}
//                         onChange={(e) => {
//                             setAuthor(e.target.value);
//                             setErrors((prev) => ({ ...prev, author: undefined }));
//                         }}
//                         bg="#f7f7f7"
//                         borderRadius="md"
//                         boxShadow="md"
//                     />
//                     {errors.author && <Text color="red.500">{errors.author}</Text>}
//                 </FormControl>

//                 <FormControl isInvalid={!!errors.designation}>
//                     <FormLabel>Designation</FormLabel>
//                     <Input
//                         type="text"
//                         value={designation}
//                         onChange={(e) => {
//                             setDesignation(e.target.value);
//                             setErrors((prev) => ({ ...prev, designation: undefined }));
//                         }}
//                         bg="#f7f7f7"
//                         borderRadius="md"
//                         boxShadow="md"
//                     />
//                     {errors.designation && <Text color="red.500">{errors.designation}</Text>}
//                 </FormControl>

//                 <FormControl isInvalid={!!errors.title}>
//                     <FormLabel>Testimonial Title</FormLabel>
//                     <Input
//                         type="text"
//                         value={title}
//                         onChange={(e) => {
//                             setTitle(e.target.value);
//                             setErrors((prev) => ({ ...prev, title: undefined }));
//                         }}
//                         bg="#f7f7f7"
//                         borderRadius="md"
//                         boxShadow="md"
//                     />
//                     {errors.title && <Text color="red.500">{errors.title}</Text>}
//                 </FormControl>

//                 <FormControl isInvalid={!!errors.content}>
//                     <FormLabel>Testimonial Content</FormLabel>
//                     <Textarea
//                         value={content}
//                         onChange={(e) => {
//                             setContent(e.target.value);
//                             setErrors((prev) => ({ ...prev, content: undefined }));
//                         }}
//                         bg="#f7f7f7"
//                         borderRadius="md"
//                         boxShadow="md"
//                     />
//                     {errors.content && <Text color="red.500">{errors.content}</Text>}
//                 </FormControl>

//                 <Button
//                     onClick={handleUpdate}
//                     colorScheme="blue"
//                     size="lg"
//                     mt={4}
//                     boxShadow="md"
//                 >
//                     Update Testimonial
//                 </Button>
//             </VStack>
//         </Box>
//     );
// };

// export default EditTestimonial;

import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page
