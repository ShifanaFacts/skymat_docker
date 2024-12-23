"use client";
import React, { useEffect, useState } from "react";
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
    Switch
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import axios from "axios";

const Testimonials = () => {
    const [activeSection, setActiveSection] = useState("viewTestimonials");
    const [testimonialsList, setTestimonialsList] = useState([]);

    // Fetch testimonials
    const getTestimonials = async () => {
        try {
            const response = await axios.post("/api/open_gate", {
                containerId: ["GetTestimonials"],
            });
            if (response?.data?.[0]?.data?.testimonials) {
                const data = response?.data?.[0]?.data?.testimonials;
                setTestimonialsList(data);
            }
        } catch (error) {
            console.error("Error fetching testimonials:", error);
        }
    };

    // Re-fetch testimonials on load
    useEffect(() => {
        getTestimonials();
    }, []);

    const renderContent = () => {
        switch (activeSection) {
            case "addTestimonial":
                return (
                    <AddTestimonialForm
                        onTestimonialAdded={() => {
                            getTestimonials(); // Refresh testimonials after addition
                        }}
                    />
                );
            case "viewTestimonials":
                return <ViewTestimonialsList testimonials={testimonialsList} />;
            default:
                return <AddTestimonialForm />;
        }
    };

    return (
        <Flex height={"100vh"} overflow={"scroll"}>
            <Box
                width="250px"
                bg="#f4f4f4"
                padding={4}
                boxShadow="lg"
                position={"sticky"}
                top={"0px"}
            >
                <Text fontSize="xl" fontWeight="bold" mb={4}>
                    Manage Testimonials
                </Text>
                <VStack align="start">
                    <Button
                        width="100%"
                        variant={activeSection === "addTestimonial" ? "solid" : "ghost"}
                        onClick={() => setActiveSection("addTestimonial")}
                    >
                        Add New Testimonial
                    </Button>
                    <Button
                        width="100%"
                        variant={activeSection === "viewTestimonials" ? "solid" : "ghost"}
                        onClick={() => setActiveSection("viewTestimonials")}
                    >
                        View Testimonials
                    </Button>
                </VStack>
            </Box>
            <Box flex="1" padding={5} bg="#fff" justifyContent="flex-start">
                {renderContent()}
            </Box>
        </Flex>
    );
};

const AddTestimonialForm = ({ onTestimonialAdded }) => {
    const [author, setAuthor] = useState("");
    const [designation, setDesignation] = useState("");
    const [content, setContent] = useState("");
    const [title, setTitle] = useState("");
    const [errors, setErrors] = useState({});
    const toast = useToast();

    const validateForm = () => {
        const newErrors = {};
        if (!author) newErrors.author = "Author name is required.";
        if (!designation) newErrors.designation = "Designation is required.";
        if (!content) newErrors.content = "Testimonial content is required.";
        if (!title) newErrors.title = "Testimonial title is required.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;

        try {
            const response = await axios.post("/api/open_gate", {
                containerId: ["AddTestimonials"],
                title: title,
                description: content, // content should be used for the testimonial body, not description
                author: author,
                designation: designation,
                isActive: "",
            });

            if (response) {
                toast({
                    title: "Testimonial added.",
                    description: "Your testimonial has been added successfully.",
                    status: "success",
                    duration: 3000,
                    isClosable: true,
                });
                setAuthor("");
                setDesignation("");
                setContent("");
                setTitle("");
                setErrors({});
                onTestimonialAdded(); // Notify parent to refresh testimonials
            }
        } catch (error) {
            toast({
                title: "Error adding testimonial.",
                description: "There was an error while adding your testimonial.",
                status: "error",
                duration: 3000,
                isClosable: true,
            });
        }
    };



    return (
        <Box>
            <Text fontSize="2xl" mb={5} fontWeight="bold">
                Add Testimonial
            </Text>
            <VStack spacing={4} align="stretch">
               
                <FormControl isInvalid={!!errors.author}>
                    <FormLabel>Author Name</FormLabel>
                    <Input
                        type="text"
                        placeholder="Enter author's name"
                        value={author}
                        onChange={(e) => {
                            setAuthor(e.target.value);
                            setErrors((prev) => ({ ...prev, author: undefined }));
                        }}
                        bg="#f7f7f7"
                        borderRadius="md"
                        boxShadow="md"
                    />
                    {errors.author && <Text color="red.500">{errors.author}</Text>}
                </FormControl>

                <FormControl isInvalid={!!errors.designation}>
                    <FormLabel>Designation</FormLabel>
                    <Input
                        type="text"
                        placeholder="Enter author's designation"
                        value={designation}
                        onChange={(e) => {
                            setDesignation(e.target.value);
                            setErrors((prev) => ({ ...prev, designation: undefined }));
                        }}
                        bg="#f7f7f7"
                        borderRadius="md"
                        boxShadow="md"
                    />
                    {errors.designation && <Text color="red.500">{errors.designation}</Text>}
                </FormControl>

                <FormControl isInvalid={!!errors.title}>
                    <FormLabel>Testimonial Title</FormLabel>
                    <Input
                        type="text"
                        placeholder="Enter testimonial title"
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            setErrors((prev) => ({ ...prev, title: undefined }));
                        }}
                        bg="#f7f7f7"
                        borderRadius="md"
                        boxShadow="md"
                    />
                    {errors.title && <Text color="red.500">{errors.title}</Text>}
                </FormControl>

                <FormControl isInvalid={!!errors.content}>
                    <FormLabel>Testimonial Content</FormLabel>
                    <Textarea
                        placeholder="Enter testimonial content"
                        value={content}
                        onChange={(e) => {
                            setContent(e.target.value);
                            setErrors((prev) => ({ ...prev, content: undefined }));
                        }}
                        bg="#f7f7f7"
                        borderRadius="md"
                        boxShadow="md"
                    />
                    {errors.content && <Text color="red.500">{errors.content}</Text>}
                </FormControl>

                <Button
                    onClick={handleSubmit}
                    colorScheme="blue"
                    size="lg"
                    mt={4}
                    boxShadow="md"
                >
                    Add Testimonial
                </Button>
            </VStack>
        </Box>
    );
};

const ViewTestimonialsList = ({ testimonials }) => {

    const router = useRouter()
    return (
        <Box p={5} height={"100%"} overflowY="auto">
            <Text fontSize="2xl" mb={5} fontWeight="bold">
                Testimonials List
            </Text>
            {testimonials.length === 0 ? (
                <Text>No testimonials available at the moment.</Text>
            ) : (
                <VStack spacing={5}>
                    {testimonials.map((testimonial) => (
                        <Box
                            key={testimonial.TestimonialID}
                            p={4}
                            borderWidth={1}
                            borderRadius="md"
                            backgroundColor={testimonial?.IsActive ? "#00ff000d":"#ff00000d"}
                            boxShadow="md"
                            w="100%"
                            cursor={"pointer"}
                            onClick={() => router.push(`/adminpanel/testimonials/${testimonial.TestimonialID}`)}
                        >
                            <Text fontSize="xl" fontWeight="bold" mb={2}>
                                {testimonial.Title}
                            </Text>
                            <Text color="gray.600">
                                {testimonial.AuthorName} - {testimonial.AuthorDesignation}
                            </Text>
                        </Box>
                    ))}
                </VStack>
            )}
        </Box>
    );
};

export default Testimonials;
