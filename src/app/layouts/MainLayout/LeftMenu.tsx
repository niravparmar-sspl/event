// Import Dependencies
import { Fragment, useState } from 'react';
import { Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react';
import {
  EyeSlashIcon,
  XCircleIcon,
  EnvelopeIcon,
  DocumentTextIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/outline';
import { XMarkIcon } from '@heroicons/react/24/solid';
import { Link } from 'react-router';

import HomeIcon from '@/assets/Bold-DuoTone/home.svg?react';
import AccountIcon from '@/assets/Bold-DuoTone/widget-add.svg?react';
import GraphDotIcon from '@/assets/Bold-DuoTone/chart.svg?react';
import TransferIcon from '@/assets/Bold-DuoTone/transfer-horizontal.svg?react';
import UserMultipleGroupIcon from '@/assets/Bold-DuoTone/users-group-rounded.svg?react';
import AnnouncementIcon from '@/assets/Bold-DuoTone/email-unread.svg?react';
import MultipleFileIcon from '@/assets/Bold-DuoTone/book.svg?react';

// Local Imports
import { Button, Input } from '@/components/ui';

// ----------------------------------------------------------------------

interface LeftDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavigationItem {
  id: string;
  title: string;
  path?: string;
  icon: React.ElementType;
  children?: NavigationItem[];
}

interface ReportCategory {
  id: string;
  title: string;
  reports: ReportItem[];
}

interface ReportItem {
  id: string;
  title: string;
  path: string;
}

export function LeftMenu({ isOpen, onClose }: LeftDrawerProps) {
  const [currentView, setCurrentView] = useState<
    'main' | 'accounts' | 'email-marketing' | 'dealership-reports'
  >('main');
  const [accountsSearch, setAccountsSearch] = useState('');
  const [emailMarketingSearch, setEmailMarketingSearch] = useState('');
  const [reportsSearchQuery, setReportsSearchQuery] = useState('');

  const handleBackToMain = () => {
    setCurrentView('main');
    setAccountsSearch('');
    setEmailMarketingSearch('');
    setReportsSearchQuery('');
  };

  const handleClose = () => {
    setCurrentView('main');
    setAccountsSearch('');
    setEmailMarketingSearch('');
    setReportsSearchQuery('');
    onClose();
  };

  const navigationItems: NavigationItem[] = [
    {
      id: 'organization-home',
      title: 'Organization Home',
      path: '/dashboards/events',
      icon: HomeIcon,
    },
    {
      id: 'accounts',
      title: 'Accounts',
      icon: AccountIcon,
      children: [
        {
          id: 'show-inactive-account',
          title: 'Add Account',
          path: '/dashboards/add-account',
          icon: PlusIcon,
        },
        {
          id: 'account-details',
          title: 'Account Details',
          path: '/dashboards/account-details',
          icon: DocumentTextIcon,
        },
        {
          id: 'show-inactive-accounts',
          title: 'Show Inactive Accounts',
          path: '/inactive-accounts',
          icon: EyeSlashIcon,
        },
      ],
    },
    {
      id: 'dealership-dashboard',
      title: 'Dealership Dashboard',
      path: '/dashboards',
      icon: GraphDotIcon,
    },
    {
      id: 'transfer-to-customer',
      title: 'Transfer to Customer',
      path: '/transfer-customer',
      icon: TransferIcon,
    },
    {
      id: 'user-list',
      title: 'User List',
      path: '/users',
      icon: UserMultipleGroupIcon,
    },
    {
      id: 'email-marketing',
      title: 'Email Marketing',
      icon: AnnouncementIcon,
      children: [
        {
          id: 'create-email',
          title: 'Create Email',
          path: '/email-marketing/create',
          icon: EnvelopeIcon,
        },
        {
          id: 'campaign-analytics',
          title: 'Campaign Analytics',
          path: '/email-marketing/analytics',
          icon: EnvelopeIcon,
        },
      ],
    },
    {
      id: 'dealership-reports',
      title: 'Dealership Reports',
      icon: MultipleFileIcon,
      children: [
        {
          id: 'report-schedules',
          title: 'Report Schedules',
          path: '/reports/schedules',
          icon: DocumentTextIcon,
        },
        {
          id: 'all-gps-trackers',
          title: 'All GPS Trackers & Vehicle Inventory',
          path: '/reports/gps-trackers',
          icon: DocumentTextIcon,
        },
        {
          id: 'gps-tracker-uninstall',
          title: 'GPS Tracker Uninstall',
          path: '/reports/uninstall',
          icon: DocumentTextIcon,
        },
        {
          id: 'gps-tracker-inventory',
          title: 'GPS Tracker Inventory',
          path: '/reports/inventory',
          icon: DocumentTextIcon,
        },
        {
          id: 'bluetooth-tag-install',
          title: 'Bluetooth Tag Install Report',
          path: '/reports/bluetooth-install',
          icon: DocumentTextIcon,
        },
        {
          id: 'transfer-exclusion-list',
          title: 'Transfer Exclusion List',
          path: '/transfer-exclusions',
          icon: XCircleIcon,
        },
      ],
    },
  ];

  // Categorized Reports Structure based on the image
  const reportCategories: ReportCategory[] = [
    {
      id: 'scheduled-reports',
      title: 'Scheduled Reports',
      reports: [],
    },
    {
      id: 'transfer',
      title: 'Transfer',
      reports: [
        {
          id: 'auto-transfer-report',
          title: 'Auto Transfer Report',
          path: '/reports/auto-transfer',
        },
        {
          id: 'unprotected-customer-report',
          title: 'Unprotected Customer Report',
          path: '/reports/unprotected-customer',
        },
      ],
    },
    {
      id: 'gps-tracker',
      title: 'GPS Tracker',
      reports: [
        {
          id: 'gps-tracker-install-report',
          title: 'GPS Tracker Install Report',
          path: '/reports/gps-tracker-install',
        },
        {
          id: 'gps-tracker-uninstall-report',
          title: 'GPS Tracker Uninstall Report',
          path: '/reports/gps-tracker-uninstall',
        },
        {
          id: 'gps-tracker-inventory-report',
          title: 'GPS Tracker Inventory Report',
          path: '/reports/gps-tracker-inventory',
        },
        {
          id: 'gps-tracker-battery-report',
          title: 'GPS Tracker Battery Report',
          path: '/reports/gps-tracker-battery',
        },
        {
          id: 'ghost-tracker-report',
          title: 'Ghost Tracker Report',
          path: '/reports/ghost-tracker',
        },
      ],
    },
    {
      id: 'vehicle',
      title: 'Vehicle',
      reports: [
        {
          id: 'vehicle-inventory-report',
          title: 'Vehicle Inventory Report',
          path: '/reports/vehicle-inventory',
        },
        {
          id: 'vehicle-sold-report',
          title: 'Vehicle Sold Report',
          path: '/reports/vehicle-sold',
        },
        {
          id: 'unprotected-vehicle-report',
          title: 'Unprotected Vehicle Report',
          path: '/reports/unprotected-vehicle',
        },
        {
          id: 'vehicle-battery-report',
          title: 'Vehicle Battery Report',
          path: '/reports/vehicle-battery',
        },
        {
          id: 'excluded-vehicle-report',
          title: 'Excluded Vehicle Report',
          path: '/reports/excluded-vehicle',
        },
      ],
    },
    {
      id: 'other-reports',
      title: 'Other Reports',
      reports: [
        {
          id: 'geofence-activity-report',
          title: 'Geofence Activity Report',
          path: '/reports/geofence-activity',
        },
        {
          id: 'gps-mileage-report',
          title: 'GPS Mileage Report',
          path: '/reports/gps-mileage',
        },
        {
          id: 'all-gps-tracker-vehicle-inventory',
          title: 'All GPS Tracker & Vehicle Inventory',
          path: '/reports/all-gps-tracker-vehicle-inventory',
        },
        {
          id: 'intermittent-cable-health-report',
          title: 'Intermittent Cable Health Report',
          path: '/reports/intermittent-cable-health',
        },
      ],
    },
  ];

  // Filter functions for search
  const filteredAccountItems =
    navigationItems
      .find((item) => item.id === 'accounts')
      ?.children?.filter((child) =>
        child.title.toLowerCase().includes(accountsSearch.toLowerCase()),
      ) || [];

  const filteredEmailMarketingItems =
    navigationItems
      .find((item) => item.id === 'email-marketing')
      ?.children?.filter((child) =>
        child.title.toLowerCase().includes(emailMarketingSearch.toLowerCase()),
      ) || [];

  // Filter reports across all categories
  const filteredReportCategories = reportCategories
    .map((category) => ({
      ...category,
      reports: category.reports.filter(
        (report) =>
          report.title.toLowerCase().includes(reportsSearchQuery.toLowerCase()) ||
          category.title.toLowerCase().includes(reportsSearchQuery.toLowerCase()),
      ),
    }))
    .filter(
      (category) =>
        category.reports.length > 0 ||
        category.title.toLowerCase().includes(reportsSearchQuery.toLowerCase()),
    );

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-100" onClose={handleClose}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-700/30 backdrop-blur-[1px] transition-opacity dark:bg-black/40" />
        </TransitionChild>

        <TransitionChild
          as={Fragment}
          enter="ease-out transform-gpu transition-transform duration-200"
          enterFrom="-translate-x-full"
          enterTo="translate-x-0"
          leave="ease-in transform-gpu transition-transform duration-200"
          leaveFrom="translate-x-0"
          leaveTo="-translate-x-full"
        >
          <DialogPanel className="fixed left-0 top-0 flex h-full w-80 transform-gpu flex-col bg-white transition-transform duration-200 dark:bg-dark-700">
            {/* Close button positioned at top-right */}
            <div className="flex justify-end pt-2 px-2">
              <Button
                onClick={handleClose}
                variant="flat"
                isIcon
                className="size-8 rounded-full hover:bg-gray-100 dark:hover:bg-dark-600"
              >
                <XMarkIcon className="size-5" />
              </Button>
            </div>

            {/* Header Section */}
            <div className="px-6 -mt-2">
              <h3 className="text-lg font-medium text-gray-800 dark:text-dark-50">
                Dealership Menu
              </h3>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 dark:border-dark-600 mx-6 mt-5"></div>

            {/* Navigation Menu */}
            <div className="flex-1 overflow-hidden relative">
              {/* Main View */}
              <Transition
                show={currentView === 'main'}
                as={Fragment}
                enter="transition-all duration-300 ease-out"
                enterFrom="opacity-0 -translate-x-full"
                enterTo="opacity-100 translate-x-0"
                leave="transition-all duration-300 ease-in"
                leaveFrom="opacity-100 translate-x-0"
                leaveTo="opacity-0 -translate-x-full"
              >
                <div className="absolute inset-0 px-4 py-4 space-y-1 overflow-y-auto">
                  {/* Organization Home */}
                  <Link
                    to="/dashboards/events"
                    className="group flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg transition-all duration-200 ease-in-out"
                    onClick={handleClose}
                  >
                    <HomeIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    <span className="transition-colors duration-200">Organization Home</span>
                  </Link>

                  {/* Accounts */}
                  <div
                    className="group flex items-center justify-between px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out"
                    onClick={() => setCurrentView('accounts')}
                  >
                    <div className="flex items-center gap-3 transition-all duration-200">
                      <AccountIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                      <span className="transition-colors duration-200">Accounts</span>
                    </div>
                    <ChevronRightIcon className="size-4 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 text-gray-400" />
                  </div>

                  {/* Dealership Dashboard */}
                  <Link
                    to="/dashboards"
                    className="group flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg transition-all duration-200 ease-in-out"
                    onClick={handleClose}
                  >
                    <GraphDotIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    <span className="transition-colors duration-200">Dealership Dashboard</span>
                  </Link>

                  {/* Transfer to Customer */}
                  <Link
                    to="/transfer-customer"
                    className="group flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg transition-all duration-200 ease-in-out"
                    onClick={handleClose}
                  >
                    <TransferIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    <span className="transition-colors duration-200">Transfer to Customer</span>
                  </Link>

                  {/* User List */}
                  <Link
                    to="/users"
                    className="group flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg transition-all duration-200 ease-in-out"
                    onClick={handleClose}
                  >
                    <UserMultipleGroupIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    <span className="transition-colors duration-200">User List</span>
                  </Link>

                  {/* Email Marketing */}
                  <div
                    className="group flex items-center justify-between px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out"
                    onClick={() => setCurrentView('email-marketing')}
                  >
                    <div className="flex items-center gap-3 transition-all duration-200">
                      <AnnouncementIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                      <span className="transition-colors duration-200">Email Marketing</span>
                    </div>
                    <ChevronRightIcon className="size-4 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 text-gray-400" />
                  </div>

                  {/* Dealership Reports */}
                  <div
                    className="group flex items-center justify-between px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out"
                    onClick={() => setCurrentView('dealership-reports')}
                  >
                    <div className="flex items-center gap-3 transition-all duration-200">
                      <MultipleFileIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                      <span className="transition-colors duration-200">Dealership Reports</span>
                    </div>
                    <ChevronRightIcon className="size-4 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 text-gray-400" />
                  </div>
                </div>
              </Transition>

              {/* Accounts Sub-menu View */}
              <Transition
                show={currentView === 'accounts'}
                as={Fragment}
                enter="transition-all duration-300 ease-out"
                enterFrom="opacity-0 translate-x-full"
                enterTo="opacity-100 translate-x-0"
                leave="transition-all duration-300 ease-in"
                leaveFrom="opacity-100 translate-x-0"
                leaveTo="opacity-0 translate-x-full"
              >
                <div className="absolute inset-0 h-full flex flex-col">
                  {/* Header with Back Button */}
                  <div className="flex items-center justify-between px-4 pt-3 pb-2">
                    <div className="flex items-center gap-3">
                      <Button
                        onClick={handleBackToMain}
                        variant="flat"
                        isIcon
                        className="size-8 rounded-full hover:bg-gray-100 dark:hover:bg-dark-600"
                      >
                        <ArrowLeftIcon className="size-4" />
                      </Button>
                      <h3 className="text-base font-medium text-gray-700 dark:text-dark-100">
                        Accounts
                      </h3>
                    </div>
                  </div>

                  {/* Search Box */}
                  <div className="px-4 pt-1 pb-2">
                    <Input
                      placeholder="Search accounts..."
                      value={accountsSearch}
                      onChange={(e) => setAccountsSearch(e.target.value)}
                      classNames={{
                        input: 'text-sm h-9 border-gray-200 dark:border-dark-500',
                      }}
                      prefix={<MagnifyingGlassIcon className="size-4 text-gray-400" />}
                    />
                  </div>

                  {/* Account Items */}
                  <div className="flex-1 px-4 pb-4 space-y-1 overflow-y-auto scrollbar-thin">
                    {filteredAccountItems.map((item, index) => (
                      <Link
                        key={index}
                        to={item.path!}
                        className="group flex items-center px-3 py-2 text-sm text-gray-600 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg transition-all duration-200 ease-in-out"
                        onClick={handleClose}
                      >
                        <span className="transition-colors duration-200">{item.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </Transition>

              {/* Email Marketing Sub-menu View */}
              <Transition
                show={currentView === 'email-marketing'}
                as={Fragment}
                enter="transition-all duration-300 ease-out"
                enterFrom="opacity-0 translate-x-full"
                enterTo="opacity-100 translate-x-0"
                leave="transition-all duration-300 ease-in"
                leaveFrom="opacity-100 translate-x-0"
                leaveTo="opacity-0 translate-x-full"
              >
                <div className="absolute inset-0 h-full flex flex-col">
                  {/* Header with Back Button */}
                  <div className="flex items-center justify-between px-4 pt-3 pb-2">
                    <div className="flex items-center gap-3">
                      <Button
                        onClick={handleBackToMain}
                        variant="flat"
                        isIcon
                        className="size-8 rounded-full hover:bg-gray-100 dark:hover:bg-dark-600"
                      >
                        <ArrowLeftIcon className="size-4" />
                      </Button>
                      <h3 className="text-base font-medium text-gray-700 dark:text-dark-100">
                        Email Marketing
                      </h3>
                    </div>
                  </div>

                  {/* Search Box */}
                  <div className="px-4 pt-1 pb-2">
                    <Input
                      placeholder="Search email marketing..."
                      value={emailMarketingSearch}
                      onChange={(e) => setEmailMarketingSearch(e.target.value)}
                      classNames={{
                        input: 'text-sm h-9 border-gray-200 dark:border-dark-500',
                      }}
                      prefix={<MagnifyingGlassIcon className="size-4 text-gray-400" />}
                    />
                  </div>

                  {/* Email Marketing Items */}
                  <div className="flex-1 px-4 pb-4 space-y-1 overflow-y-auto scrollbar-thin">
                    {filteredEmailMarketingItems.map((item, index) => (
                      <Link
                        key={index}
                        to={item.path!}
                        className="group flex items-center px-3 py-2 text-sm text-gray-600 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg transition-all duration-200 ease-in-out"
                        onClick={handleClose}
                      >
                        <span className="transition-colors duration-200">{item.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </Transition>

              {/* Dealership Reports Sub-menu View */}
              <Transition
                show={currentView === 'dealership-reports'}
                as={Fragment}
                enter="transition-all duration-300 ease-out"
                enterFrom="opacity-0 translate-x-full"
                enterTo="opacity-100 translate-x-0"
                leave="transition-all duration-300 ease-in"
                leaveFrom="opacity-100 translate-x-0"
                leaveTo="opacity-0 translate-x-full"
              >
                <div className="absolute inset-0 h-full flex flex-col">
                  {/* Header with Back Button */}
                  <div className="flex items-center justify-between px-4 pt-3 pb-2">
                    <div className="flex items-center gap-3">
                      <Button
                        onClick={handleBackToMain}
                        variant="flat"
                        isIcon
                        className="size-8 rounded-full hover:bg-gray-100 dark:hover:bg-dark-600"
                      >
                        <ArrowLeftIcon className="size-4" />
                      </Button>
                      <h3 className="text-base font-medium text-gray-700 dark:text-dark-100">
                        Dealership Reports
                      </h3>
                    </div>
                  </div>

                  {/* Search Box */}
                  <div className="px-4 pt-1 pb-2">
                    <Input
                      placeholder="Search reports..."
                      value={reportsSearchQuery}
                      onChange={(e) => setReportsSearchQuery(e.target.value)}
                      classNames={{
                        input: 'text-sm h-9 border-gray-200 dark:border-dark-500',
                      }}
                      prefix={<MagnifyingGlassIcon className="size-4 text-gray-400" />}
                    />
                  </div>

                  {/* Reports Items - Categorized */}
                  <div className="flex-1 px-4 pb-4 space-y-3 overflow-y-auto scrollbar-thin">
                    {filteredReportCategories.map((category, categoryIndex) => (
                      <div key={categoryIndex} className="space-y-1">
                        {/* Category Title */}
                        {category.reports.length > 0 && (
                          <div className="px-2 py-1">
                            <h4 className="text-xs-plus font-medium text-gray-800 dark:text-dark-400 tracking-wider">
                              {category.title}
                            </h4>
                          </div>
                        )}

                        {/* Category Reports */}
                        {category.reports.map((report, reportIndex) => (
                          <Link
                            key={reportIndex}
                            to={report.path}
                            className="group flex items-center px-3 py-2 text-sm text-gray-600 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg transition-all duration-200 ease-in-out ml-2"
                            onClick={handleClose}
                          >
                            <span className="transition-colors duration-200">{report.title}</span>
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </Transition>
            </div>
          </DialogPanel>
        </TransitionChild>
      </Dialog>
    </Transition>
  );
}
