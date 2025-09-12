// Import Dependencies
import  { Fragment, useState } from "react";
import { useNavigate } from "react-router";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import {
  ArrowLeftStartOnRectangleIcon,
  ChevronRightIcon,
  ArrowLeftIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { XMarkIcon } from "@heroicons/react/24/solid";

// Local Imports
import { Avatar, Button, Input } from "@/components/ui";

// Import SVG Icons from Bold-DuoTone as React Components  
import HomeIcon from "@/assets/Bold-DuoTone/home-angle.svg?react";
import SearchIcon from "@/assets/Bold-DuoTone/magnifer-zoom.svg?react";
import ChartBarIcon from "@/assets/Bold-DuoTone/chart-2.svg?react";
import ListBulletIcon from "@/assets/Bold-DuoTone/checklist-minimalistic.svg?react";
import DocumentTextIcon from "@/assets/Bold-DuoTone/document-text.svg?react";
import UserIcon from "@/assets/Bold-DuoTone/user.svg?react";
import KeyIcon from "@/assets/Bold-DuoTone/key-minimalistic.svg?react";

// ----------------------------------------------------------------------

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileMenu({ isOpen, onClose }: ProfileDrawerProps) {
  const navigate = useNavigate();

  const [reportsSearch, setReportsSearch] = useState("");
  const [organizationSearch, setOrganizationSearch] = useState("");
  const [currentView, setCurrentView] = useState<'main' | 'org-home' | 'organization-lists' | 'reports'>('main');
  const [orgHomeSearch, setOrgHomeSearch] = useState("");



  const reports = [
    { name: "Scheduled Reports", isCategory: false },
    { name: "Customer Transfer Report", isCategory: false },
    { name: "Skipped Auto Transfer Report", isCategory: false },
    { name: "DMS Sync Summary Report", isCategory: false },
    { name: "Predictive Battery Depletion Report", isCategory: false },
    { name: "Active Rooftop & Tracker Report", isCategory: false },
    { name: "Account Summary Report", isCategory: false }
  ];

  const organizationDeviceLists = [
    { name: "GPS Tracker List", path: "report/GPSTrackerList" },
    { name: "Customer List",  path : "" },
    { name: "Dealership List", path : "" },
    { name: "Bluetooth Hub List", path : "" },
    { name: "Bluetooth Tag List", path : "" },
    { name: "Active Map View List", path : "" },
  ];

  const orgHomeItems = [
    { name: "Dealer Test EF", isMainCategory: true },
    { name: "Dealer Test EF 2", isMainCategory: false },
    { name: "Koons Automotive", isMainCategory: false },
    { name: "Dealer Test EF 3", isMainCategory: false },
    { name: "Indian Tracker", isMainCategory: false },
    { name: "Nice Move", isMainCategory: true },
    { name: "Superior Automotive Group", isMainCategory: true },
    { name: "TrackSafe", isMainCategory: true },
    { name: "Waypoint", isMainCategory: true },
    { name: "Adams Auto", isMainCategory: false },
    { name: "Alderman Automotive", isMainCategory: false },
    { name: "Atlas Motors LLC", isMainCategory: false },
    { name: "Auto Giant", isMainCategory: false },
    { name: "Auto Giant 1", isMainCategory: false },
    { name: "Auto Giant Demo", isMainCategory: false },
    { name: "Auto Giant Test", isMainCategory: false },
    { name: "Auto United", isMainCategory: false },
    { name: "Autobarn", isMainCategory: false },
    { name: "Test Auto Group", isMainCategory: false },
    { name: "Demo Auto Group", isMainCategory: false },
    { name: "Axis Chevrolet", isMainCategory: false },
    { name: "Barnett Auto Group", isMainCategory: false }
  ];

  const filteredReports = reports.filter(report =>
    report.name.toLowerCase().includes(reportsSearch.toLowerCase())
  );

  const filteredOrganizationLists = organizationDeviceLists.filter(item =>
    item.name.toLowerCase().includes(organizationSearch.toLowerCase())
  );

  const filteredOrgHomeItems = orgHomeItems.filter(item =>
    item.name.toLowerCase().includes(orgHomeSearch.toLowerCase())
  );

  const handleBackToMain = () => {
    setCurrentView('main');
    setOrgHomeSearch('');
    setOrganizationSearch('');
    setReportsSearch('');
  };

  const handleLogout = () => {
    // Handle logout logic here
    console.log("Logout clicked");
    handleClose();
  };

  const handleClose = () => {
    setCurrentView('main');
    setOrgHomeSearch('');
    setOrganizationSearch('');
    setReportsSearch('');
    onClose();
  };

  const handleNavigateToPage = (path: string) => {
    navigate(path);
    handleClose();
  };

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
          enterFrom="translate-x-full"
          enterTo="translate-x-0"
          leave="ease-in transform-gpu transition-transform duration-200"
          leaveFrom="translate-x-0"
          leaveTo="translate-x-full"
        >
          <DialogPanel className="fixed right-0 top-0 flex h-full w-80 transform-gpu flex-col bg-white transition-transform duration-200 dark:bg-dark-700">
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

            {/* Profile Section - Always visible */}
            <div className="flex items-start gap-4 px-6 -mt-2">
              <Avatar
                size={12}
                initialColor="primary"
                name="John Doe"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-dark-50">
                  John Doe
                </h4>
                <p className="text-sm text-gray-500 dark:text-dark-300">
                  Administrator
                </p>
              </div>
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
                  {/* Org Home */}
                  <div 
                    className="group flex items-center justify-between px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out"
                    onClick={() => setCurrentView('org-home')}
                  >
                    <div className="flex items-center gap-3 transition-all duration-200">
                      <HomeIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                      <span className="transition-colors duration-200">Org Home</span>
                    </div>
                    <ChevronRightIcon className="size-4 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 text-gray-400" />
                  </div>

                  {/* Global Search */}
                  <div className="group flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out">
                    <SearchIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    <span className="transition-colors duration-200">Global Search</span>
                  </div>

                  {/* Super Admin Dashboard */}
                  <div className="group flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out">
                    <ChartBarIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    <span className="transition-colors duration-200">Super Admin Dashboard</span>
                  </div>

                  {/* Organization and Device Lists */}
                  <div 
                    className="group flex items-center justify-between px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out"
                    onClick={() => setCurrentView('organization-lists')}
                  >
                    <div className="flex items-center gap-3 transition-all duration-200">
                      <ListBulletIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                      <span className="transition-colors duration-200">Organization and Device Lists</span>
                    </div>
                    <ChevronRightIcon className="size-4 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 text-gray-400" />
                  </div>


                  {/* Super Admin Reports */}
                  <div 
                    className="group flex items-center justify-between px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out"
                    onClick={() => setCurrentView('reports')}
                  >
                    <div className="flex items-center gap-3 transition-all duration-200">
                      <DocumentTextIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                      <span className="transition-colors duration-200">Super Admin Reports</span>
                    </div>
                    <ChevronRightIcon className="size-4 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 text-gray-400" />
                  </div>


                  {/* Second Divider */}
                  <div className="border-t border-gray-200 dark:border-dark-600 my-4"></div>

                  {/* My Account */}
                  <div className="group flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out">
                    <UserIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    <span className="transition-colors duration-200">My Account</span>
                  </div>

                  {/* Password */}
                  <div className="group flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out">
                    <KeyIcon className="size-5 transition-colors duration-200 group-hover:text-primary-600 dark:group-hover:text-primary-400" />
                    <span className="transition-colors duration-200">Password</span>
                  </div>
                </div>
              </Transition>

              {/* Org Home Sub-menu View */}
              <Transition
                show={currentView === 'org-home'}
                as={Fragment}
                enter="transition-all duration-300 ease-out"
                enterFrom="opacity-0 translate-x-full"
                enterTo="opacity-100 translate-x-0"
                leave="transition-all duration-300 ease-in"
                leaveFrom="opacity-100 translate-x-0"
                leaveTo="opacity-0 translate-x-full"
              >
                <div className="absolute inset-0 h-full flex flex-col">
                  {/* Header with Back Button and Close Button */}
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
                        Org Home
                      </h3>
                    </div>
                  </div>

                  {/* Search Box */}
                  <div className="px-4 pt-1 pb-2">
                    <Input
                      placeholder="Search Dealerships..."
                      value={orgHomeSearch}
                      onChange={(e) => setOrgHomeSearch(e.target.value)}
                      classNames={{
                        input: "text-sm h-9 border-gray-200 dark:border-dark-500"
                      }}
                      prefix={<MagnifyingGlassIcon className="size-4 text-gray-400" />}
                    />
                  </div>

                  {/* Org Home Items */}
                  <div className="flex-1 px-4 pb-4 space-y-1 overflow-y-auto scrollbar-thin">
                    {filteredOrgHomeItems.map((item, index) => (
                      <div 
                        key={index}
                        className={`group flex items-center px-3 py-2 text-sm  dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out ${
                          item.isMainCategory ? 'font-medium text-gray-700' : 'pl-6 text-gray-600'
                        }`}
                      >
                        <span className="transition-colors duration-200">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Transition>

              {/* Organization Lists Sub-menu View */}
              <Transition
                show={currentView === 'organization-lists'}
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
                        Organization and Device Lists
                      </h3>
                    </div>
                  </div>

                  {/* Search Box */}
                  <div className="px-4 pt-1 pb-2">
                    <Input
                      placeholder="Search Lists..."
                      value={organizationSearch}
                      onChange={(e) => setOrganizationSearch(e.target.value)}
                      classNames={{
                        input: "text-sm h-9 border-gray-200 dark:border-dark-500"
                      }}
                      prefix={<MagnifyingGlassIcon className="size-4 text-gray-400" />}
                    />
                  </div>

                  {/* Organization Lists Items */}
                  <div className="flex-1 px-4 pb-4 space-y-1 overflow-y-auto scrollbar-thin">
                    {filteredOrganizationLists.map((item, index) => (
                      <div 
                        key={index}
                        className="group flex items-center px-3 py-2 text-sm dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out text-gray-600"
                        onClick={() => {
                          if (item.path) {
                            handleNavigateToPage(item.path);
                          } 
                          // Add more navigation cases as needed for other list items
                        }}
                      >
                        <span className="transition-colors duration-200">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Transition>

              {/* Reports Sub-menu View */}
              <Transition
                show={currentView === 'reports'}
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
                        Super Admin Reports
                      </h3>
                    </div>
                  </div>

                  {/* Search Box */}
                  <div className="px-4 pt-1 pb-2">
                    <Input
                      placeholder="Search Reports..."
                      value={reportsSearch}
                      onChange={(e) => setReportsSearch(e.target.value)}
                      classNames={{
                        input: "text-sm h-9 border-gray-200 dark:border-dark-500"
                      }}
                      prefix={<MagnifyingGlassIcon className="size-4 text-gray-400" />}
                    />
                  </div>

                  {/* Reports Items */}
                  <div className="flex-1 px-4 pb-4 space-y-1 overflow-y-auto scrollbar-thin">
                    {filteredReports.map((report, index) => (
                      <div 
                        key={index}
                        className={`group flex items-center px-3 py-2 text-sm dark:text-dark-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-300 rounded-lg cursor-pointer transition-all duration-200 ease-in-out ${'text-gray-700'
                        }`}
                      >
                        <span className="transition-colors duration-200">{report.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Transition>
            </div>
            
                         {/* Logout Button - With fade animation */}
             <Transition
               show={currentView === 'main'}
               as={Fragment}
               enter="transition-opacity duration-100 ease-out"
               enterFrom="opacity-0"
               enterTo="opacity-100"
               leave="transition-opacity duration-100 ease-in"
               leaveFrom="opacity-100"
               leaveTo="opacity-0"
             >
               <div className="p-6">
                 <Button
                   onClick={handleLogout}
                   variant="outlined"
                   className="h-10 w-full space-x-2 rtl:space-x-reverse"
                 >
                   <ArrowLeftStartOnRectangleIcon className="size-5 text-primary-600 dark:text-primary-400" />
                   <span className="text-primary-600 dark:text-primary-400">
                     Logout
                   </span>
                 </Button>
               </div>
             </Transition>
          </DialogPanel>
        </TransitionChild>
      </Dialog>
    </Transition>
  );
} 