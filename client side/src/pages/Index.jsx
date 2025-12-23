import React, { useState, useEffect } from "react";
import BlogCard from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";
import axios from "axios";
import { decode } from "entities";
import moment from "moment";
import { toast } from "react-hot-toast";

const Index = () => {
  const [view, setView] = useState("grid"); // "grid" or "list"
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(import.meta.env.VITE_NEWS_URL, {
          withCredentials: true,
        });
        const formattedBlogs = response.data.allNews.map((blog) => ({
          id: blog._id,
          title: blog.title,
          slug: blog.slug || blog._id,
          description: decode(blog.description).replace(/<[^>]+>/g, ""), // Strip HTML tags for preview
          image: blog.image,
          author: blog.author?.name || "Unknown",
          authorImage: "https://placehold.co/50x50", // Placeholder for now as user model might not have image
          category: blog.category?.categoryName || "Uncategorized",
          date: moment(blog.createdAt).format("MMM DD, YYYY"),
          time: moment(blog.createdAt).fromNow(), // Using fromNow as "time" or could be read time if calculated
        }));
        setBlogs(formattedBlogs);
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="flex flex-col items-center text-center mb-12 space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight lg:text-6xl">
          Latest from the <span className="text-primary">Blog</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Discover the latest trends, tutorials, and insights from the world of
          web development and design.
        </p>
      </div>

      {/* View Toggle */}
      <div className="flex justify-end mb-6">
        <div className="flex items-center bg-muted p-1 rounded-lg border">
          <Button
            variant={view === "grid" ? "default" : "ghost"}
            size="sm"
            onClick={() => setView("grid")}
            className="h-8 w-8 p-0 rounded-md"
          >
            <LayoutGrid className="w-4 h-4" />
          </Button>
          <Button
            variant={view === "list" ? "default" : "ghost"}
            size="sm"
            onClick={() => setView("list")}
            className="h-8 w-8 p-0 rounded-md"
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20">Loading...</div>
      ) : (
        <div
          className={cn(
            "grid gap-8",
            view === "grid"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 max-w-4xl mx-auto"
          )}
        >
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} layout={view} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Index;
