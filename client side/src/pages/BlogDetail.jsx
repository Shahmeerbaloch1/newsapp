import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Heart, MessageCircle, Send, Calendar, Clock } from "lucide-react";
import { toast } from "react-hot-toast";
import axios from "axios";
import { decode } from "entities";
import moment from "moment";

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(124); // Mock
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([
    // Mock
    {
      id: 1,
      user: "Alice Johnson",
      avatar: "https://placehold.co/40x40",
      text: "Great article! Really enjoyed the insights.",
      date: "2 hours ago",
    },
  ]);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_NEWS_URL}/details/${slug}`,
          { withCredentials: true }
        );
        setBlog(response.data.news);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load blog details");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  const handleLike = () => {
    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newComment = {
      id: comments.length + 1,
      user: "You",
      avatar: "https://placehold.co/40x40",
      text: comment,
      date: "Just now",
    };

    setComments([newComment, ...comments]);
    setComment("");
    toast.success("Comment added!");
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!blog) return <div className="text-center py-20">Blog not found</div>;

  return (
    <div className="container mx-auto py-10 px-4 max-w-4xl">
      <Card className="overflow-hidden">
        {/* Blog Image */}
        <div className="w-full h-64 md:h-96 relative">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
            {blog.category?.categoryName || "Uncategorized"}
          </div>
        </div>

        <CardHeader className="space-y-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />{" "}
                {moment(blog.createdAt).format("MMMM Do YYYY")}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" /> {moment(blog.createdAt).fromNow()}
              </span>
            </div>
          </div>
          <CardTitle className="text-3xl md:text-4xl font-bold leading-tight">
            {blog.title}
          </CardTitle>

          {/* Author Info */}
          <div className="flex items-center gap-3 pt-2">
            <img
              src={"https://placehold.co/50x50"} // Placeholder
              alt={blog.author?.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-background shadow-sm"
            />
            <div>
              <p className="text-sm font-semibold">
                {blog.author?.name || "Unknown Author"}
              </p>
              <p className="text-xs text-muted-foreground">Author</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div
            className="prose max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: decode(blog.description) }}
          />
        </CardContent>

        <Separator className="my-4" />

        <CardFooter className="flex flex-col gap-6 items-start">
          {/* Like Section */}
          <div className="flex items-center gap-4 w-full">
            <Button
              variant={liked ? "default" : "outline"}
              size="sm"
              onClick={handleLike}
              className="gap-2 transition-all"
            >
              <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
              {liked ? "Liked" : "Like"}
              <span className="ml-1 bg-background/20 px-1.5 py-0.5 rounded text-xs">
                {likesCount}
              </span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2">
              <MessageCircle className="w-4 h-4" />
              {comments.length} Comments
            </Button>
          </div>

          {/* Comments Section */}
          <div className="w-full space-y-6">
            <h3 className="text-xl font-semibold">Comments</h3>

            {/* Add Comment Form */}
            <form onSubmit={handleAddComment} className="flex gap-4">
              <img
                src="https://placehold.co/40x40"
                alt="Your Avatar"
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1 flex gap-2">
                <Input
                  placeholder="Add a comment..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit" size="icon" disabled={!comment.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((c) => (
                <div key={c.id} className="flex gap-4">
                  <img
                    src={c.avatar}
                    alt={c.user}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{c.user}</span>
                      <span className="text-xs text-muted-foreground">
                        {c.date}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/90">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default BlogDetail;
