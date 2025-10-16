import { Page } from '@/components/ui/page';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useUserById } from '@/hooks/use-profile';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getFlagEmoji } from '@/lib/utils/get-flag-emoji';
import { useMeta, META_DATA } from '@/hooks/use-meta';

const UserDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const userId = parseInt(id || '1');
  useMeta(META_DATA.userDetail);

  const { data: user, isLoading, error } = useUserById(userId);

  if (isLoading) {
    return (
      <Page title='User Profile'>
        <div className='space-y-6'>
          {/* Header Skeleton */}
          <div className='flex items-center gap-1'>
            <Button
              variant='ghost'
              size='icon'
              onClick={() => navigate('/users')}
            >
              <ArrowLeft className='h-4 w-4' />
            </Button>
            <h2 className='text-lg font-light italic text-gray-500'>
              Back to Users
            </h2>
          </div>

          {/* Profile Header Skeleton */}
          <div className='relative h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden'>
            <div className='absolute bg-gradient-to-tr from-[#2596be] to-[#84c53e] inset-0 z-10 h-1/3 md:h-1/2'></div>
            <div className='relative flex flex-col items-center md:flex-row gap-6 p-6 z-20'>
              <Skeleton className='w-32 h-32 rounded-full' />
              <div className='flex-1 pb-1 space-y-2'>
                <Skeleton className='h-8 w-48' />
                <Skeleton className='h-4 w-64' />
              </div>
            </div>
          </div>

          {/* Information Cards Skeleton */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* Contact Information Skeleton */}
            <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                Contact Information
              </h3>
              <div className='space-y-3'>
                <div>
                  <Skeleton className='h-4 w-16 mb-1' />
                  <Skeleton className='h-5 w-full' />
                </div>
                <div>
                  <Skeleton className='h-4 w-20 mb-1' />
                  <Skeleton className='h-5 w-full' />
                </div>
                <div>
                  <Skeleton className='h-4 w-12 mb-1' />
                  <Skeleton className='h-5 w-3/4' />
                </div>
              </div>
            </div>

            {/* Personal Information Skeleton */}
            <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                Personal Information
              </h3>
              <div className='space-y-3'>
                <div>
                  <Skeleton className='h-4 w-16 mb-1' />
                  <Skeleton className='h-5 w-20' />
                </div>
                <div>
                  <Skeleton className='h-4 w-24 mb-1' />
                  <Skeleton className='h-5 w-full' />
                </div>
                <div>
                  <Skeleton className='h-4 w-20 mb-1' />
                  <Skeleton className='h-5 w-16' />
                </div>
              </div>
            </div>

            {/* Address Information Skeleton */}
            <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                Address
              </h3>
              <div className='space-y-2'>
                <Skeleton className='h-5 w-full' />
                <Skeleton className='h-5 w-3/4' />
                <Skeleton className='h-5 w-1/2' />
              </div>
            </div>

            {/* Registration Information Skeleton */}
            <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                Registration Information
              </h3>
              <div className='space-y-3'>
                <div>
                  <Skeleton className='h-4 w-24 mb-1' />
                  <Skeleton className='h-5 w-48' />
                </div>
                <div>
                  <Skeleton className='h-4 w-32 mb-1' />
                  <Skeleton className='h-5 w-24' />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Page>
    );
  }

  if (error || !user) {
    return (
      <Page title='User Detail'>
        <div className='flex items-center justify-center h-64'>
          <div className='text-center'>
            <p className='text-red-600'>Failed to load user details</p>
            <Button onClick={() => navigate('/users')} className='mt-2'>
              Back to Users
            </Button>
          </div>
        </div>
      </Page>
    );
  }

  return (
    <Page title={`${user.name}'s Profile`}>
      <div className='space-y-6'>
        {/* Header */}
        <div className='flex items-center gap-1'>
          <Button
            variant='ghost'
            size='icon'
            onClick={() => navigate('/users')}
          >
            <ArrowLeft className='h-4 w-4' />
          </Button>
          <h2 className='text-lg font-light italic text-gray-500'>
            Back to Users
          </h2>
        </div>

        {/* User Profile Card */}
        <div className='relative h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden'>
          <div className='absolute bg-gradient-to-tr from-[#2596be] to-[#84c53e] inset-0 z-10 h-1/3 md:h-1/2'></div>
          <div className='relative flex flex-col items-center md:flex-row gap-6 p-6 z-20'>
            <img
              src={user.avatar || '/images/vespa-tiger.jpg'}
              alt={user.name}
              className='w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg'
            />
            <div className='flex-1 pb-1'>
              <h3 className='text-2xl font-bold text-gray-600 md:text-white pb-2 flex items-center justify-center md:justify-start gap-2'>
                {user.name}
                {user.nat && (
                  <span className='text-2xl'>{getFlagEmoji(user.nat)}</span>
                )}
              </h3>
              <p className='text-gray-600 font-light italic'>{user.email}</p>
            </div>
          </div>
        </div>

        {/* Information Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* Contact Information */}
          <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
            <h3 className='text-lg font-semibold text-gray-800 mb-4'>
              Contact Information
            </h3>
            <div className='space-y-3'>
              <div>
                <span className='text-sm text-gray-600'>Phone</span>
                <p className='text-gray-800 font-medium'>{user.phone_number}</p>
              </div>
              {user.cell && (
                <div>
                  <span className='text-sm text-gray-600'>Cell Phone</span>
                  <p className='text-gray-800 font-medium'>{user.cell}</p>
                </div>
              )}
              <div>
                <span className='text-sm text-gray-600'>Email</span>
                <p className='text-gray-800 font-medium line-clamp-1'>{user.email}</p>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
            <h3 className='text-lg font-semibold text-gray-800 mb-4'>
              Personal Information
            </h3>
            <div className='space-y-3'>
              {user.gender && (
                <div>
                  <span className='text-sm text-gray-600'>Gender</span>
                  <p className='text-gray-800 font-medium capitalize'>
                    {user.gender}
                  </p>
                </div>
              )}
              {user.dob && (
                <div>
                  <span className='text-sm text-gray-600'>Date of Birth</span>
                  <p className='text-gray-800 font-medium'>
                    {new Date(user.dob.date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}{' '}
                    ({user.dob.age} years old)
                  </p>
                </div>
              )}
              {user.nat && (
                <div>
                  <span className='text-sm text-gray-600'>Nationality</span>
                  <p className='text-gray-800 font-medium'>
                    <span className='text-2xl mr-2'>
                      {getFlagEmoji(user.nat)}
                    </span>
                    {user.nat}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Address Information */}
          {user.location && (
            <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                Address
              </h3>
              <div className='space-y-2'>
                <p className='text-gray-800'>
                  {user.location.street.number} {user.location.street.name}
                </p>
                <p className='text-gray-800'>
                  {user.location.city}, {user.location.state}{' '}
                  {user.location.postcode}
                </p>
                <p className='text-gray-800'>{user.location.country}</p>
              </div>
            </div>
          )}

          {/* Registration Information */}
          {user.registered && (
            <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                Registration Information
              </h3>
              <div className='space-y-2'>
                <div>
                  <span className='text-sm text-gray-600'>Member Since</span>
                  <p className='text-gray-800 font-medium'>
                    {new Date(user.registered.date).toLocaleDateString(
                      'id-ID',
                      {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      }
                    )}
                  </p>
                </div>
                <div>
                  <span className='text-sm text-gray-600'>
                    Membership Duration
                  </span>
                  <p className='text-gray-800 font-medium'>
                    {user.registered.age} years
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Page>
  );
};

export default UserDetailPage;
