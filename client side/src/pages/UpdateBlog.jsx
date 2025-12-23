import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import RichTextEditor from "@/components/RichTextEditor";
import ImageUpload from "@/components/ImageUpload";
import { toast } from "react-hot-toast";
import DropdownSearch from "@/components/DropdownSearch";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { decode } from "entities";

const UpdateBlog = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [initialImage, setInitialImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [getCategory, setGetCategory] = useState("");
  let navigate = useNavigate();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get(import.meta.env.VITE_NEWS_URL, {
          withCredentials: true,
        });
        const allNews = response.data.allNews;
        const blog = allNews.find((item) => item._id === id);

        if (blog) {
          setTitle(blog.title);
          // Decode description to show in editor
          setDescription(decode(blog.description));
          // Handle category - assuming blog.category is populated object
          setGetCategory(blog.category?._id || blog.category);
          setInitialImage(blog.image);
        } else {
          toast.error("Blog not found");
          navigate("/blogs");
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch blog details");
      }
    };
    if (id) {
      fetchBlog();
    }
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) {
      toast.error("Please fill in title and description");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      if (image) {
        formData.append("file", image);
      }
      formData.append("category", getCategory);

      let response = await axios.put(
        `${import.meta.env.VITE_NEWS_URL}/update/${id}`,
        formData,
        { withCredentials: true }
      );

      if (response.status === 200) {
        toast.success(`${response.data.message}`);
        navigate("/blogs");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-10 px-4 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Update Blog</CardTitle>
          <CardDescription>
            Update your blog post details below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <DropdownSearch
              getCategory={getCategory}
              setGetCategory={setGetCategory}
            />
            <div className="space-y-2">
              <Label htmlFor="title">Blog Title</Label>
              <Input
                id="title"
                placeholder="Enter an engaging title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Cover Image</Label>
              <ImageUpload
                onImageUpload={setImage}
                initialPreview={initialImage}
              />
            </div>

            <div className="space-y-2">
              <Label>Content</Label>
              <RichTextEditor content={description} onChange={setDescription} />
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button onClick={handleSubmit} disabled={loading} size="lg">
            {loading ? "Updating..." : "Update Blog"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default UpdateBlog;
