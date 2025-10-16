import { Separator } from '@radix-ui/react-separator';
import { Outlet } from 'react-router';
import { AppSidebar } from '../app-sidebar';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '../ui/sidebar';
import { Skeleton } from '../ui/skeleton';
import { useProfile } from '@/hooks/use-profile';

export default function AuthenticatedLayout() {
  const { data: user, isLoading } = useProfile();

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className='w-full max-w-full overflow-x-hidden'>
        <header className='flex py-4 sm:py-[30px] shrink-0 items-center gap-2 border-b px-4 bg-white w-full max-w-full overflow-x-hidden'>
          <SidebarTrigger className='-ml-1 flex-shrink-0' />
          <Separator
            orientation='vertical'
            className='mr-2 data-[orientation=vertical]:h-4 flex-shrink-0'
          />
          <div className='flex justify-end w-full items-center gap-2 min-w-0'>
            <div className='flex items-center gap-1 sm:gap-2 flex-shrink-0'>
              <div className='flex items-center justify-center w-full h-8 rounded'>
                <div className='flex items-center gap-3 pr-2 sm:pr-4 min-w-0'>
                  {isLoading ? (
                    <>
                      <div className='hidden sm:flex flex-col items-end gap-2 min-w-0'>
                        <Skeleton className='h-5 w-32' />
                        <Skeleton className='h-4 w-40' />
                      </div>
                      <Skeleton className='w-10 h-10 rounded-full flex-shrink-0' />
                    </>
                  ) : (
                    <>
                      <div className='hidden sm:flex flex-col gap-0.2 min-w-0'>
                        <span className='font-bold truncate text-end'>
                          {user?.name || 'User Name'}
                        </span>
                        <span className='font-extralight truncate text-end text-sm'>
                          {user?.email || 'User Email'}
                        </span>
                      </div>
                      <img
                        src={user?.avatar || '/images/vespa-tiger.jpg'}
                        alt='User Avatar'
                        className='w-10 h-10 sm:w-10 sm:h-10 rounded-full flex-shrink-0'
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>
        <div className='w-full max-w-full overflow-x-hidden'>
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
