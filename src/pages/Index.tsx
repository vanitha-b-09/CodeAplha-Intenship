import { useAuth } from '@/contexts/AuthContext';
import { useFeedPosts } from '@/hooks/usePosts';
import { MainLayout } from '@/components/layout/MainLayout';
import { PostCard } from '@/components/social/PostCard';
import { CreatePostForm } from '@/components/social/CreatePostForm';
import { Skeleton } from '@/components/ui/skeleton';

const Index = () => {
  const { user } = useAuth();
  const { data: posts, isLoading } = useFeedPosts();

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto py-6 space-y-6">
        {/* Hero Section for logged out users */}
        {!user && (
          <div className="text-center py-12 space-y-4">
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              Welcome to <span className="gradient-text">Socially</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Connect with friends, share your thoughts, and discover amazing content.
            </p>
          </div>
        )}

        {/* Create Post Form */}
        {user && <CreatePostForm compact />}

        {/* Feed Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-foreground">
            {user ? 'Your Feed' : 'Latest Posts'}
          </h2>
        </div>

        {/* Posts */}
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 rounded-xl border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <Skeleton className="h-20 w-full" />
              </div>
            ))}
          </div>
        ) : posts?.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {user
                ? "No posts yet. Follow some users or create your first post!"
                : "No posts yet. Be the first to post!"}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts?.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Index;
