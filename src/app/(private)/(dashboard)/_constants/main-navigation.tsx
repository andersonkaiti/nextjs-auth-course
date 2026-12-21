import {
  ChartBarIcon,
  FolderIcon,
  LayoutDashboardIcon,
  ListIcon,
  UsersIcon,
} from 'lucide-react'

export const mainNavigation = [
  {
    title: 'Dashboard',
    url: '/',
    icon: <LayoutDashboardIcon />,
  },
  {
    title: 'Lifecycle',
    url: '#',
    icon: <ListIcon />,
  },
  {
    title: 'Analytics',
    url: '#',
    icon: <ChartBarIcon />,
  },
  {
    title: 'Projects',
    url: '/projects',
    icon: <FolderIcon />,
  },
  {
    title: 'Team',
    url: '#',
    icon: <UsersIcon />,
  },
]
