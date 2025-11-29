import { useParams } from 'react-router-dom';
import { useProfileByUsername } from '@/hooks/useProfile';
import { useUserPosts } from '@/hooks/usePosts';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProfileHeader } from '@/components/social/ProfileHeader';
import { PostCard } from '@/components/social/PostCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function Profile() {
  const { username } = useParams<{ username: string }>();
  const { data: profile, isLoading: isLoadingProfile } = useProfileByUsername(username);
  const { data: posts, isLoading: isLoadingPosts } = useUserPosts(profile?.id);

  if (isLoadingProfile) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto py-6 space-y-6">
          <Skeleton className="h-48 w-full rounded-xl" />
          <div className="flex items-center gap-4">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!profile) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto py-12 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground">User not found</h1>
          <p className="text-muted-foreground mt-2">This profile doesn't exist.</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto py-6 space-y-6">
        <ProfileHeader profile={profile} postsCount={posts?.length || 0} />

        <div className="border-t border-border pt-6">
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">Posts</h2>
          
          {isLoadingPosts ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="p-4 rounded-xl border border-border bg-card">
                  <Skeleton className="h-20 w-full" />
                </div>
              ))}
            </div>
          ) : posts?.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No posts yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts?.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
