import React from 'react';
import { Calendar, Clock, Tag } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { Button } from './ui/button';
import { useBlogs } from '../hooks/useBlogs';
import type { Blog } from '../services/api';

interface BlogListProps {
  onSelectBlog: (blog: Blog) => void;
  selectedBlogId?: number;
}

const BlogList: React.FC<BlogListProps> = ({ onSelectBlog, selectedBlogId }) => {
  const { data: blogs, isLoading, error } = useBlogs();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full" />
            </CardContent>
            <CardFooter>
              <Skeleton className="h-4 w-1/4" />
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <p className="text-red-600">Error loading blogs: {(error as Error).message}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Latest Blogs</h2>
        <Badge variant="secondary">{blogs?.length || 0} articles</Badge>
      </div>

      <div className="space-y-4">
        {blogs?.map((blog) => (
          <Card
            key={blog.id}
            className={`cursor-pointer hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 ${
              selectedBlogId === blog.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => onSelectBlog(blog)}
          >
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <div className="flex flex-wrap gap-2">
                  {blog.category.map((cat) => (
                    <Badge key={cat} variant="outline" className="text-xs">
                      {cat}
                    </Badge>
                  ))}
                </div>
              </div>
              <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {formatDate(blog.date)}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground line-clamp-3">{blog.description}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="ghost" size="sm" className="gap-1">
                <Clock className="h-4 w-4" />
                Read more
              </Button>
            </CardFooter>
          </Card>
        ))}

        {blogs?.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground">No blogs found. Create your first blog!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default BlogList;