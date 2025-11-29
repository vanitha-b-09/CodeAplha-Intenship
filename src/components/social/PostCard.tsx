import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Trash2, MoreHorizontal } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '@/contexts/AuthContext';
import { useLikePost, useUnlikePost } from '@/hooks/useLikes';
import { useDeletePost, Post } from '@/hooks/usePosts';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { user } = useAuth();
  const likePost = useLikePost();
  const unlikePost = useUnlikePost();
  const deletePost = useDeletePost();
  const [isLikeAnimating, setIsLikeAnimating] = useState(false);

  const isLiked = user ? post.likes.some(like => like.user_id === user.id) : false;
  const likesCount = post.likes.length;
  const commentsCount = post.comments.length;
  const isOwner = user?.id === post.user_id;

  const handleLike = async () => {
    if (!user) {
      toast.error('Please sign in to like posts');
      return;
    }

    setIsLikeAnimating(true);
    setTimeout(() => setIsLikeAnimating(false), 300);

    try {
      if (isLiked) {
        await unlikePost.mutateAsync(post.id);
      } else {
        await likePost.mutateAsync(post.id);
      }
    } catch (error) {
      toast.error('Failed to update like');
    }
  };

  const handleDelete = async () => {
    try {
      await deletePost.mutateAsync(post.id);
      toast.success('Post deleted');
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  return (
    <Card className="card-hover border-border bg-card animate-fade-in">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <Link to={`/profile/${post.profiles.username}`} className="flex items-center gap-3 group">
            <Avatar className="h-10 w-10 ring-2 ring-border group-hover:ring-primary transition-all">
              <AvatarImage src={post.profiles.avatar_url || ''} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {post.profiles.username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {post.profiles.full_name || post.profiles.username}
              </p>
              <p className="text-sm text-muted-foreground">
                @{post.profiles.username} · {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
              </p>
            </div>
          </Link>
          
          {isOwner && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleDelete} className="text-destructive">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* Content */}
        <Link to={`/post/${post.id}`}>
          <p className="text-foreground whitespace-pre-wrap mb-3">{post.content}</p>
          
          {post.image_url && (
            <div className="rounded-xl overflow-hidden mb-3">
              <img
                src={post.image_url}
                alt="Post"
                className="w-full object-cover max-h-96 hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          )}
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-4 pt-2 border-t border-border">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 text-sm transition-colors ${
              isLiked ? 'text-destructive' : 'text-muted-foreground hover:text-destructive'
            }`}
          >
            <Heart
              className={`h-5 w-5 ${isLiked ? 'fill-current' : ''} ${isLikeAnimating ? 'like-animation' : ''}`}
            />
            <span>{likesCount}</span>
          </button>
          
          <Link
            to={`/post/${post.id}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{commentsCount}</span>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
