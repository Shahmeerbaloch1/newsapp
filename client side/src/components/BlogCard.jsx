import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const BlogCard = ({ blog, layout = "grid" }) => {
  const isList = layout === "list";

  return (
    <Link to={`/blog/${blog.slug}`} className="group block h-full">
      <Card
        className={cn(
          "h-full overflow-hidden border-border/50 bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group-hover:border-primary/50",
          isList ? "flex flex-col md:flex-row" : "flex flex-col"
        )}
      >
        {/* Image Section */}
        <div
          className={cn(
            "relative overflow-hidden shrink-0",
            isList ? "w-full md:w-1/3 h-48 md:h-auto" : "w-full h-48"
          )}
        >
          <img
            src={blog.image}
            alt={blog.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 text-xs font-semibold text-white bg-primary/90 rounded-full shadow-sm backdrop-blur-sm">
              {blog.category}
            </span>
          </div>
        </div>

        {/* Content Container */}
        <div className="flex flex-col flex-1">
          {/* Content Section */}
          <CardHeader className="p-5 pb-2">
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {blog.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> {blog.time}
              </span>
            </div>
            <h3 className="text-xl font-bold leading-tight tracking-tight group-hover:text-primary transition-colors line-clamp-2">
              {blog.title}
            </h3>
          </CardHeader>

          <CardContent className="p-5 pt-2 pb-4 flex-1">
            <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
              {blog.description}
            </p>
          </CardContent>

          {/* Footer Section */}
          <CardFooter className="p-5 pt-0 flex items-center justify-between mt-auto">
            <div className="flex items-center gap-2">
              <img
                src={blog.authorImage}
                alt={blog.author}
                className="w-8 h-8 rounded-full object-cover border border-border"
              />
              <span className="text-sm font-medium text-foreground/80">
                {blog.author}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 text-primary p-0 hover:bg-transparent hover:text-primary/80"
            >
              Read More{" "}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </CardFooter>
        </div>
      </Card>
    </Link>
  );
};

export default BlogCard;
