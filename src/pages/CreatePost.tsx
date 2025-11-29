import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { MainLayout } from '@/components/layout/MainLayout';
import { CreatePostForm } from '@/components/social/CreatePostForm';
import { Button } from '@/components/ui/button';

export default function CreatePost() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto py-6 flex justify-center">
          <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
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

        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Create Post</h1>
          <p className="text-muted-foreground">Share your thoughts with the world</p>
        </div>

        <CreatePostForm />
      </div>
    </MainLayout>
  );
}
