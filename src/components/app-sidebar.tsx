import * as React from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';
import { User, Profile2User } from 'iconsax-reactjs';
import { Link, useLocation } from 'react-router';

type MenuItem = {
  title: string;
  url: string;
  icon: any;
  permission?: string;
};

const data = {
  versions: [],
  navMain: [
    {
      title: 'Main Menu',
      items: [
        {
          title: 'Users',
          url: '/users',
          icon: Profile2User,
        },
        {
          title: 'My Profile',
          url: '/profile',
          icon: User,
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const location = useLocation();

  const isActive = (url: string) => {
    // Handle root path specially
    if (url === '/users') {
      return (
        location.pathname === '/users' ||
        location.pathname === '/' ||
        location.pathname.startsWith('/users/')
      );
    }
    if (url === '/profile') {
      return location.pathname === '/profile';
    }
    return location.pathname === url;
  };

  const renderMenuItem = (item: MenuItem) => {
    return (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton asChild isActive={isActive(item.url)} size={'lg'}>
          <Link to={item.url}>
            <item.icon
              size={30}
              variant='Bold'
              className={isActive(item.url) ? 'text-sidebar-accent-foreground' : ''}
            />
            <span>{item.title}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <div className='flex items-center gap-2'>
          <img
            src='/images/company-logo.png'
            alt='Company Logo'
            className='h-6 w-6 object-contain'
          />
          <span className='font-bold text-xl'>Profiler</span>
        </div>
      </SidebarHeader>
      <SidebarContent className='p-6 pt-0'>
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>{item.items.map(renderMenuItem)}</SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
