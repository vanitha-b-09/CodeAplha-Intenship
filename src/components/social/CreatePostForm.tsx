import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Image, Send, X } from 'lucide-react';
import { useCreatePost } from '@/hooks/usePosts';
import { useCurrentProfile } from '@/hooks/useProfile';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface CreatePostFormProps {
  onSuccess?: () => void;
  compact?: boolean;
}

export function CreatePostForm({ onSuccess, compact = false }: CreatePostFormProps) {
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);
  const { data: profile } = useCurrentProfile();
  const createPost = useCreatePost();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      toast.error('Please write something');
      return;
    }

    try {
      await createPost.mutateAsync({ content: content.trim(), imageUrl: imageUrl.trim() || undefined });
      setContent('');
      setImageUrl('');
      setShowImageInput(false);
      toast.success('Post created!');
      onSuccess?.();
      if (!compact) {
        navigate('/');
      }
    } catch (error) {
      toast.error('Failed to create post');
    }
  };

  return (
    <Card className="border-border bg-card">
      <CardContent className={compact ? 'p-4' : 'p-6'}>
        <form onSubmit={handleSubmit}>
          <div className="flex gap-3">
            <Avatar className="h-10 w-10 ring-2 ring-border">
              <AvatarImage src={profile?.avatar_url || ''} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {profile?.username?.charAt(0).toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 space-y-3">
              <Textarea
                placeholder="What's on your mind?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[80px] resize-none border-border bg-background input-focus"
                maxLength={500}
              />
              
              {showImageInput && (
                <div className="flex items-center gap-2">
                  <Input
                    type="url"
                    placeholder="Image URL (optional)"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="border-border bg-background input-focus"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setShowImageInput(false);
                      setImageUrl('');
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
              
              {imageUrl && (
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src={imageUrl}
                    alt="Preview"
                    className="w-full max-h-48 object-cover"
                    onError={() => toast.error('Invalid image URL')}
                  />
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowImageInput(!showImageInput)}
                >
                  <Image className="h-4 w-4 mr-2" />
                  Image
                </Button>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">
                    {content.length}/500
                  </span>
                  <Button
                    type="submit"
                    variant="gradient"
                    disabled={!content.trim() || createPost.isPending}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    {createPost.isPending ? 'Posting...' : 'Post'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
