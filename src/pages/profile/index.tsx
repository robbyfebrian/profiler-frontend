import { Page } from '@/components/ui/page';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useMeta, META_DATA } from '@/hooks/use-meta';
import { useProfile } from '@/hooks/use-profile';
import { getFlagEmoji } from '@/lib/utils/get-flag-emoji';

const Index = () => {
  useMeta(META_DATA.profile);

  const { data: profile, isLoading, error } = useProfile();

  if (isLoading) {
    return (
      <Page title='My Profile'>
        <div className='space-y-6'>
          {/* Profile Header Skeleton */}
          <div className='relative h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden'>
            <div className='absolute bg-gradient-to-tr from-[#2596be] to-[#84c53e] inset-0 z-10 md:h-1/2 h-1/3'></div>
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

  if (error) {
    return (
      <Page title='My Profile'>
        <div className='flex items-center justify-center h-64'>
          <div className='text-center'>
            <p className='text-red-600'>Failed to load profile</p>
            <Button onClick={() => window.location.reload()} className='mt-2'>
              Retry
            </Button>
          </div>
        </div>
      </Page>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <Page title='My Profile'>
      <div className='space-y-6'>
        {/* Profile Header */}
        <div className='relative h-full bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden'>
          <div className='absolute bg-gradient-to-tr from-[#2596be] to-[#84c53e] inset-0 z-10 md:h-1/2 h-1/3'></div>
          <div className='relative flex flex-col items-center md:flex-row gap-6 p-6 z-20'>
            <img
              src={profile.avatar || '/images/vespa-tiger.jpg'}
              alt={profile.name}
              className='w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg'
            />
            <div className='flex-1 pb-1'>
              <h2 className='text-2xl font-bold text-gray-600 md:text-white pb-2 flex items-center justify-center md:justify-start gap-2'>
                {profile.name}
              </h2>
              <p className='text-gray-600 font-light italic min-w-min'>{profile.email}</p>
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
                <p className='text-gray-800 font-medium'>
                  {profile.phone_number}
                </p>
              </div>
              {profile.cell && (
                <div>
                  <span className='text-sm text-gray-600'>Cell Phone</span>
                  <p className='text-gray-800 font-medium'>{profile.cell}</p>
                </div>
              )}
              <div>
                <span className='text-sm text-gray-600'>Email</span>
                <p className='text-gray-800 font-medium line-clamp-1'>{profile.email}</p>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
            <h3 className='text-lg font-semibold text-gray-800 mb-4'>
              Personal Information
            </h3>
            <div className='space-y-3'>
              {profile.gender && (
                <div>
                  <span className='text-sm text-gray-600'>Gender</span>
                  <p className='text-gray-800 font-medium capitalize'>
                    {profile.gender}
                  </p>
                </div>
              )}
              {profile.dob && (
                <div>
                  <span className='text-sm text-gray-600'>Date of Birth</span>
                  <p className='text-gray-800 font-medium'>
                    {new Date(profile.dob.date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}{' '}
                    ({profile.dob.age} years old)
                  </p>
                </div>
              )}
              {profile.nat && (
                <div>
                  <span className='text-sm text-gray-600'>Nationality</span>
                  <p className='text-gray-800 font-medium'>
                    <span className='text-2xl mr-2'>
                      {getFlagEmoji(profile.nat)}
                    </span>
                    {profile.nat}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Address Information */}
          {profile.location && (
            <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                Address
              </h3>
              <div className='space-y-2'>
                <p className='text-gray-800'>
                  {profile.location.street.number}{' '}
                  {profile.location.street.name}
                </p>
                <p className='text-gray-800'>
                  {profile.location.city}, {profile.location.state}{' '}
                  {profile.location.postcode}
                </p>
                <p className='text-gray-800'>{profile.location.country}</p>
              </div>
            </div>
          )}

          {/* Registration Information */}
          {profile.registered && (
            <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                Registration Information
              </h3>
              <div className='space-y-2'>
                <div>
                  <span className='text-sm text-gray-600'>Member Since</span>
                  <p className='text-gray-800 font-medium'>
                    {new Date(profile.registered.date).toLocaleDateString(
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
                    {profile.registered.age} years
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

export default Index;
