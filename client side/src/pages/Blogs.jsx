import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import axios from "axios";
import { Pencil, Plus, Trash } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { decode } from "entities";

export const title = "Item with Image Media";

const Blogs = () => {
  let navigate = useNavigate();
  let [blogs, setBlogs] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const confirmDelete = (id) => {
    setDeleteId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await axios.delete(
        `${import.meta.env.VITE_NEWS_URL}/delete/${deleteId}`,
        {
          withCredentials: true,
        }
      );
      toast.success("Blog deleted successfully");
      setBlogs(blogs.filter((blog) => blog._id !== deleteId));
      setIsDeleteDialogOpen(false);
      setDeleteId(null);
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete blog");
    }
  };

  let [loading, setLoading] = useState(false);
  useEffect(() => {
    async function fetchCategory() {
      try {
        setLoading(true);
        const response = await axios.get(import.meta.env.VITE_NEWS_URL, {
          withCredentials: true,
        });
        setBlogs(response.data.allNews);
        setLoading(false);
      } catch (error) {
        toast.error(`${error.response.data.message}`);
      } finally {
        setLoading(false);
      }
    }
    fetchCategory();
  }, []);

  return (
    <Card>
      <CardContent>
        <div>
          <Button onClick={() => navigate("/add-blog")}>
            <Plus /> Add New Blog
          </Button>
        </div>
        <div className="flex w-full max-w-6xl flex-col gap-6 mt-4">
          <ItemGroup className="gap-4">
            {blogs.map((item) => (
              <Item
                key={item._id}
                className="bg-background cursor-pointer hover:bg-accent/50 transition-colors"
                variant="outline"
                onClick={() => navigate(`/blog/${item._id}`)}
              >
                <ItemMedia variant="image">
                  <img
                    alt={item.title}
                    className="object-cover grayscale"
                    height={32}
                    src={item.image}
                    width={32}
                  />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle className="line-clamp-1">
                    {item.title} -{" "}
                    <span className="text-muted-foreground">
                      {item.category?.categoryName || "Uncategorized"}
                    </span>
                  </ItemTitle>
                  <ItemDescription
                    className="line-clamp-2"
                    dangerouslySetInnerHTML={{
                      __html: decode(item.description),
                    }}
                  />
                </ItemContent>
                <ItemContent className="flex-none text-center">
                  <ItemDescription>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </ItemDescription>
                  <ItemDescription className="flex gap-2">
                    <Button
                      variant="outline"
                      size={"icon"}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/update-blog/${item._id}`);
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size={"icon"}
                      onClick={(e) => {
                        e.stopPropagation();
                        confirmDelete(item._id);
                      }}
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        </div>
      </CardContent>

      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete the
              blog post.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default Blogs;
