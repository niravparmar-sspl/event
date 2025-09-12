// Import Dependencies
import clsx from "clsx";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import SearchIcon from "@/assets/dualicons/search.svg?react";

// Local Imports
import { useThemeContext } from "@/app/contexts/theme/context";
import { Search } from "@/components/template/Search";
import { Avatar, Button } from "@/components/ui";
import { SidebarToggleBtn } from "@/components/shared/SidebarToggleBtn";
import { useDisclosure } from "@/hooks";
import { LeftMenu } from "../LeftMenu";
import { ProfileMenu } from "../ProfileMenu";
import { Link } from "react-router";

// ----------------------------------------------------------------------

export function Header() {
  const { cardSkin } = useThemeContext();
  const [isProfileDrawerOpen, { open: openProfileDrawer, close: closeProfileDrawer }] = useDisclosure();
  const [isLeftDrawerOpen, { open: openLeftDrawer, close: closeLeftDrawer }] = useDisclosure();

  return (
    <header
      className={clsx(
        "app-header transition-content sticky top-0 z-20 flex h-[65px] shrink-0 items-center justify-between border-b border-gray-200 bg-white/80 px-(--margin-x) backdrop-blur-sm backdrop-saturate-150 dark:border-dark-600",
        cardSkin === "shadow" ? "dark:bg-dark-750/80" : "dark:bg-dark-900/80",
      )}
    >
      <div className="flex items-center gap-2"> 
        <SidebarToggleBtn onClick={openLeftDrawer} />
        <Link to="/" className="flex items-center gap-3">
          <img 
            src={`${import.meta.env.BASE_URL}images/Delears/GetEventLogo-bgremove.png`}
            alt="Dealer Logo" 
            className="h-10 w-auto duration-300 hover:scale-105"
          />
          <span className="text-base font-semibold text-gray-800 dark:text-dark-100 duration-300 hover:scale-105">
            Dealer Test EF
          </span>
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <Search
          renderButton={(open) => (
            <>
              <Button
                onClick={open}
                unstyled
                className="h-9 w-64 justify-between gap-2 rounded-full border border-gray-300 px-3 text-xs-plus hover:border-gray-400 dark:border-dark-500 dark:hover:border-dark-400 max-sm:hidden"
              >
                <div className="flex items-center gap-2">
                  <MagnifyingGlassIcon className="size-4" />
                  <span className="text-gray-400 dark:text-dark-300">
                    Search VIN, Stock, Device ...
                  </span>
                </div>
                
              </Button>

              <Button
                onClick={open}
                variant="flat"
                isIcon
                className="relative size-9 rounded-full sm:hidden"
              >
                <SearchIcon className="size-6 text-gray-900 dark:text-dark-100" />
              </Button>
            </>
          )}
        />

        <div className="flex items-center px-3">
          <div className="text-center">
            <h6 className="dark:text-dark-50 text-xs font-normal text-gray-400 transition-colors duration-300 hover:text-primary-600 dark:hover:text-primary-400">
              Local Time (EST)
            </h6>
            <h4 className="dark:text-dark-50 text-base font-medium text-gray-600 transition-colors duration-300 hover:text-primary-600 dark:hover:text-primary-400">
              11:24:58
            </h4>
          </div>
        </div>

        <Avatar
          initialColor="primary" 
          name="John Doe" 
          size={10}
          loading="eager"
          className="cursor-pointer dark:hover:ring-primary-800 transition-all"
          onClick={openProfileDrawer}
        />

      </div>
      <LeftMenu isOpen={isLeftDrawerOpen} onClose={closeLeftDrawer} />
      <ProfileMenu isOpen={isProfileDrawerOpen} onClose={closeProfileDrawer} />
    </header>
  );
}
