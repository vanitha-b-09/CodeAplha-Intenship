import { useState } from 'react';
import { Calendar, Edit2, Save, X } from 'lucide-react';
import { format } from 'date-fns';
import { useAuth } from '@/contexts/AuthContext';
import { Profile, useUpdateProfile } from '@/hooks/useProfile';
import { useFollowersCount, useFollowingCount } from '@/hooks/useFollows';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { FollowButton } from './FollowButton';
import { toast } from 'sonner';

interface ProfileHeaderProps {
  profile: Profile;
  postsCount: number;
}

export function ProfileHeader({ profile, postsCount }: ProfileHeaderProps) {
  const { user } = useAuth();
  const { data: followersCount } = useFollowersCount(profile.id);
  const { data: followingCount } = useFollowingCount(profile.id);
  const updateProfile = useUpdateProfile();
  
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(profile.full_name || '');
  const [bio, setBio] = useState(profile.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url || '');

  const isOwner = user?.id === profile.id;

  const handleSave = async () => {
    try {
      await updateProfile.mutateAsync({
        full_name: fullName.trim() || null,
        bio: bio.trim() || null,
        avatar_url: avatarUrl.trim() || null,
      });
      setIsEditing(false);
      toast.success('Profile updated!');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const handleCancel = () => {
    setFullName(profile.full_name || '');
    setBio(profile.bio || '');
    setAvatarUrl(profile.avatar_url || '');
    setIsEditing(false);
  };

  return (
    <div className="relative">
      {/* Cover gradient */}
      <div className="h-32 md:h-48 rounded-xl bg-gradient-to-br from-primary/30 via-accent/20 to-secondary" />
      
      {/* Profile info */}
      <div className="px-4 md:px-6 pb-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between -mt-12 md:-mt-16">
          <div className="flex flex-col md:flex-row md:items-end gap-4">
            {isEditing ? (
              <div className="space-y-2">
                <Avatar className="h-24 w-24 md:h-32 md:w-32 ring-4 ring-background">
                  <AvatarImage src={avatarUrl} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                    {profile.username.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <Input
                  placeholder="Avatar URL"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  className="text-xs"
                />
              </div>
            ) : (
              <Avatar className="h-24 w-24 md:h-32 md:w-32 ring-4 ring-background">
                <AvatarImage src={profile.avatar_url || ''} />
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {profile.username.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            )}
            
            <div className="space-y-1 pt-2">
              {isEditing ? (
                <Input
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="font-display text-xl font-bold"
                />
              ) : (
                <h1 className="font-display text-2xl font-bold text-foreground">
                  {profile.full_name || profile.username}
                </h1>
              )}
              <p className="text-muted-foreground">@{profile.username}</p>
            </div>
          </div>
          
          <div className="mt-4 md:mt-0 flex gap-2">
            {isOwner ? (
              isEditing ? (
                <>
                  <Button variant="outline" onClick={handleCancel}>
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                  <Button variant="gradient" onClick={handleSave} disabled={updateProfile.isPending}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                </>
              ) : (
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit2 className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              )
            ) : (
              <FollowButton targetUserId={profile.id} />
            )}
          </div>
        </div>

        {/* Bio */}
        <div className="mt-4">
          {isEditing ? (
            <Textarea
              placeholder="Write a bio..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="resize-none"
              maxLength={160}
            />
          ) : profile.bio ? (
            <p className="text-foreground">{profile.bio}</p>
          ) : null}
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Joined {format(new Date(profile.created_at), 'MMMM yyyy')}</span>
          </div>
          <div className="flex gap-4">
            <span>
              <strong className="text-foreground">{postsCount}</strong>{' '}
              <span className="text-muted-foreground">posts</span>
            </span>
            <span>
              <strong className="text-foreground">{followersCount || 0}</strong>{' '}
              <span className="text-muted-foreground">followers</span>
            </span>
            <span>
              <strong className="text-foreground">{followingCount || 0}</strong>{' '}
              <span className="text-muted-foreground">following</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
