import {
  HiOutlineTicket,
  HiOutlineBell,
  HiOutlineChartSquareBar,
  HiOutlineUserCircle,
} from 'react-icons/hi';
import { RxDashboard } from 'react-icons/rx';
import { PiUsersThreeBold, PiScrollBold } from 'react-icons/pi';

import type { SideNavItem } from '~/types';

export const GYMKHANA_WHATSAPP_URL =
  'https://whatsapp.com/channel/0029Vb6rfBqG8l5KvOIVik16';

export const homePageItems: SideNavItem[] = [
  {
    name: 'About Us',
    Icon: RxDashboard,
    href: '/gymkhanaPage',
  },
  {
    name: 'All Events',
    Icon: HiOutlineTicket,
    href: '/events',
  },
  {
    name: 'All Clubs',
    Icon: PiUsersThreeBold,
    href: '/clubs',
  },
  {
    name: 'Notice',
    Icon: PiScrollBold,
    href: GYMKHANA_WHATSAPP_URL,
  },
];

// Kept for future static sections (not linked from the public site yet).
export const infoItems: SideNavItem[] = [
  {
    name: 'Notifications',
    Icon: HiOutlineBell,
    href: GYMKHANA_WHATSAPP_URL,
  },
  {
    name: 'Academics',
    Icon: HiOutlineChartSquareBar,
    href: '/gymkhanaPage',
  },
  {
    name: 'Contact',
    Icon: HiOutlineUserCircle,
    href: 'mailto:gymkhana25@zohomail.in',
  },
];
