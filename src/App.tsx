import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FileText, PlusCircle } from 'lucide-react';
import BlogList from './components/BlogList';
import BlogDetail from './components/BlogDetail';
import CreateBlogForm from './components/CreateBlogForm';
import Layout from './components/Layout';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import type { Blog } from './services/api';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [activeTab, setActiveTab] = useState<'read' | 'create'>('read');

  const handleBlogSelect = (blog: Blog) => {
    setSelectedBlog(blog);
    setActiveTab('read');
  };

  const handleCreateSuccess = () => {
    setSelectedBlog(null);
    setActiveTab('read');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <Layout>
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight">Blog Application</h1>
            <p className="text-lg text-muted-foreground">
              A modern blog platform built with React, TanStack Query, and shadcn/ui
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'read' | 'create')}>
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="read" className="gap-2">
                <FileText className="h-4 w-4" />
                Read Blogs
              </TabsTrigger>
              <TabsTrigger value="create" className="gap-2">
                <PlusCircle className="h-4 w-4" />
                Create Blog
              </TabsTrigger>
            </TabsList>

            <TabsContent value="read" className="space-y-6">
              <div className="grid gap-8 lg:grid-cols-2">
                <div className="space-y-6">
                  <BlogList 
                    onSelectBlog={handleBlogSelect} 
                    selectedBlogId={selectedBlog?.id}
                  />
                </div>

                <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]">
                  {selectedBlog ? (
                    <BlogDetail 
                      blogId={selectedBlog.id} 
                      onBack={() => setSelectedBlog(null)}
                    />
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 text-center">
                      <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold">No blog selected</h3>
                      <p className="text-muted-foreground mt-2">
                        Select a blog from the list to read its content
                      </p>
                      <Button 
                        variant="outline" 
                        className="mt-4"
                        onClick={() => setActiveTab('create')}
                      >
                        Or create a new blog
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="create">
              <div className="max-w-2xl mx-auto">
                <CreateBlogForm onSuccess={handleCreateSuccess} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </Layout>
    </QueryClientProvider>
  );
}

export default App;