import { Page } from '@/components/ui/page';
import { Button } from '@/components/ui/button';
import { useUsers } from '@/hooks/use-profile';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMeta } from '@/hooks/use-meta';
import { getFlagEmoji } from '@/lib/utils/get-flag-emoji';

const UsersPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 9;

  useMeta({ title: 'Users List', description: 'List of all users' });

  const { data, isLoading, error } = useUsers(currentPage, resultsPerPage);

  if (isLoading) {
    return (
      <Page title='User List'>
        <div className='space-y-6'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {Array.from({ length: resultsPerPage }).map((_, i) => (
              <div
                key={i}
                className='bg-white rounded-lg p-6 shadow-sm border border-gray-200 animate-pulse'
                aria-hidden='true'
              >
                {/* Avatar and Name Section */}
                <div className='flex items-center gap-4 mb-4'>
                  <div className='w-16 h-16 rounded-full bg-gray-200 border-2 border-gray-200' />
                  <div className='flex-1'>
                    <div className='h-5 bg-gray-200 rounded w-3/4 mb-2' />
                    <div className='h-4 bg-gray-200 rounded w-full' />
                  </div>
                </div>

                {/* Details Section */}
                <div className='space-y-3 text-sm'>
                  {/* Phone */}
                  <div className='flex justify-between'>
                    <div className='h-4 bg-gray-200 rounded w-16' />
                    <div className='h-4 bg-gray-200 rounded w-24' />
                  </div>
                  {/* Gender */}
                  <div className='flex justify-between'>
                    <div className='h-4 bg-gray-200 rounded w-16' />
                    <div className='h-4 bg-gray-200 rounded w-16' />
                  </div>
                  {/* Nationality */}
                  <div className='flex justify-between'>
                    <div className='h-4 bg-gray-200 rounded w-20' />
                    <div className='h-4 bg-gray-200 rounded w-12' />
                  </div>
                </div>

                {/* Button */}
                <div className='h-9 bg-gray-200 rounded mt-6' />
              </div>
            ))}
          </div>

          {/* Pagination Skeleton */}
          <div className='relative flex justify-center items-center gap-2 mt-8'>
            <div className='hidden md:block absolute left-0 top-0 bottom-0'>
              <div className='h-4 bg-gray-200 rounded w-40 animate-pulse' />
            </div>
            <div className='h-10 bg-gray-200 rounded w-24 animate-pulse' />
            <div className='h-6 bg-gray-200 rounded w-16 animate-pulse' />
            <div className='h-10 bg-gray-200 rounded w-24 animate-pulse' />
          </div>
        </div>
      </Page>
    );
  }

  if (error) {
    return (
      <Page title='Users'>
        <div className='flex items-center justify-center h-64'>
          <div className='text-center'>
            <p className='text-red-600'>Failed to load users</p>
            <Button onClick={() => window.location.reload()} className='mt-2'>
              Retry
            </Button>
          </div>
        </div>
      </Page>
    );
  }

  return (
    <Page title='User List'>
      <div className='space-y-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {data?.users.map((user) => (
            <Link
              key={user.id}
              to={`/users/${user.id}`}
              className='bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow'
            >
              <div className='flex items-center gap-4 mb-4'>
                <img
                  src={user.avatar || '/images/vespa-tiger.jpg'}
                  alt={user.name}
                  className='w-16 h-16 rounded-full object-cover border-2 border-gray-200'
                />
                <div className='flex-1 truncate'>
                  <h3 className='font-semibold text-gray-800'>{user.name}</h3>
                  <p className='text-sm text-gray-600'>{user.email}</p>
                </div>
              </div>

              <div className='space-y-2 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-gray-600'>Phone:</span>
                  <span className='text-gray-800'>{user.phone_number}</span>
                </div>
                {user.gender && (
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Gender:</span>
                    <span className='text-gray-800 capitalize'>
                      {user.gender}
                    </span>
                  </div>
                )}
                {user.nat && (
                  <div className='flex justify-between items-center'>
                    <span className='text-gray-600'>Nationality:</span>
                    <span className='text-gray-800 flex items-center gap-1'>
                      <span className='text-lg'>{getFlagEmoji(user.nat)}</span>
                      {user.nat}
                    </span>
                  </div>
                )}
              </div>

              <Button variant='gradient' className='w-full mt-4'>
                View Details
              </Button>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className='relative flex justify-center items-center gap-2 mt-8'>
          <div className='hidden lg:block absolute left-0 top-0 bottom-0 text-sm text-gray-600'>
            Page {currentPage} - Total Users: {data?.users.length}
          </div>
          <Button
            variant='outline'
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <div className='flex items-center px-4'>
            <span className='text-gray-700'>Page {currentPage}</span>
          </div>
          <Button
            variant='outline'
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </Page>
  );
};

export default UsersPage;
