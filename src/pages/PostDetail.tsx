import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePost } from '@/hooks/usePosts';
import { MainLayout } from '@/components/layout/MainLayout';
import { PostCard } from '@/components/social/PostCard';
import { CommentSection } from '@/components/social/CommentSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: post, isLoading } = usePost(id);

  if (isLoading) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto py-6 space-y-6">
          <Skeleton className="h-8 w-24" />
          <div className="p-4 rounded-xl border border-border bg-card">
            <div className="flex items-center gap-3 mb-4">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!post) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto py-12 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground">Post not found</h1>
          <p className="text-muted-foreground mt-2">This post doesn't exist or was deleted.</p>
          <Link to="/">
            <Button variant="gradient" className="mt-4">Go Home</Button>
          </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto py-6 space-y-6">
        {/* Back button */}
        <Link to="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Feed
          </Button>
        </Link>

        {/* Post */}
        <PostCard post={post} />

        {/* Comments */}
        <Card className="border-border bg-card">
          <CardContent className="p-4">
            <CommentSection postId={post.id} />
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
