import { useAuth } from '@/contexts/AuthContext';
import { useIsFollowing, useFollow, useUnfollow } from '@/hooks/useFollows';
import { Button } from '@/components/ui/button';
import { UserPlus, UserMinus } from 'lucide-react';
import { toast } from 'sonner';

interface FollowButtonProps {
  targetUserId: string;
  className?: string;
}

export function FollowButton({ targetUserId, className }: FollowButtonProps) {
  const { user } = useAuth();
  const { data: isFollowing, isLoading } = useIsFollowing(targetUserId);
  const follow = useFollow();
  const unfollow = useUnfollow();

  if (!user || user.id === targetUserId) return null;

  const handleClick = async () => {
    try {
      if (isFollowing) {
        await unfollow.mutateAsync(targetUserId);
        toast.success('Unfollowed');
      } else {
        await follow.mutateAsync(targetUserId);
        toast.success('Following!');
      }
    } catch (error) {
      toast.error('Failed to update follow status');
    }
  };

  const isPending = follow.isPending || unfollow.isPending;

  return (
    <Button
      variant={isFollowing ? 'outline' : 'gradient'}
      onClick={handleClick}
      disabled={isLoading || isPending}
      className={className}
    >
      {isFollowing ? (
        <>
          <UserMinus className="h-4 w-4 mr-2" />
          Unfollow
        </>
      ) : (
        <>
          <UserPlus className="h-4 w-4 mr-2" />
          Follow
        </>
      )}
    </Button>
  );
}
