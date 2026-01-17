import React from 'react';
import { Calendar, Tag, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { Button } from './ui/button';
import { useBlog } from '../hooks/useBlogs';

interface BlogDetailProps {
  blogId: number;
  onBack: () => void;
}

const BlogDetail: React.FC<BlogDetailProps> = ({ blogId, onBack }) => {
  const { data: blog, isLoading, error } = useBlog(blogId);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <Card className="h-full">
        <CardHeader>
          <Button variant="ghost" className="w-fit gap-2 mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to list
          </Button>
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-64 w-full rounded-lg" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <p className="text-red-600">Error loading blog: {(error as Error).message}</p>
            <Button onClick={onBack} variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to blog list
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!blog) {
    return (
      <Card>
        <CardContent className="pt-6 text-center">
          <p className="text-muted-foreground">Blog not found</p>
          <Button onClick={onBack} variant="outline" className="mt-4 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to blog list
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full overflow-hidden">
      <CardHeader>
        <div className="space-y-4">
          <Button onClick={onBack} variant="ghost" className="w-fit gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to list
          </Button>
          
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {blog.category.map((cat) => (
                <Badge key={cat} variant="secondary" className="gap-1">
                  <Tag className="h-3 w-3" />
                  {cat}
                </Badge>
              ))}
            </div>
            
            <CardTitle className="text-3xl">{blog.title}</CardTitle>
            
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(blog.date)}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {blog.coverImage && (
          <div className="rounded-lg overflow-hidden">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="w-full h-64 md:h-96 object-cover rounded-lg"
            />
          </div>
        )}
        
        <div className="space-y-4">
          <p className="text-lg font-medium text-muted-foreground">{blog.description}</p>
          
          <div className="prose max-w-none">
            <p className="whitespace-pre-line leading-relaxed">{blog.content}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BlogDetail;