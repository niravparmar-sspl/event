// src/components/shared/modals/ExportDialog.tsx
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Fragment, useRef, useState } from "react";
import { Button } from "@/components/ui";

export type ExportOptions = {
  scope: "default" | "filtered";
  includeHeaders: boolean;
  onlyTransferred: boolean;
};

type Props = {
  isOpen: boolean;
  format: string | null;
  onClose: () => void;
  onConfirm: (opts: ExportOptions) => void;
  hasActiveFilters?: boolean;
  showAdvanced?: boolean;
};

export default function ExportDialog({
  isOpen,
  format,
  onClose,
  onConfirm,
  hasActiveFilters = true,
  showAdvanced = false,
}: Props) {
  const saveRef = useRef<HTMLButtonElement | null>(null);
  const [opts, setOpts] = useState<ExportOptions>({
    scope: "default",
    includeHeaders: true,
    onlyTransferred: false,
  });

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 sm:px-5"
        onClose={onClose}
        initialFocus={saveRef}
      >
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 z-0 bg-gray-900/50 backdrop-blur-sm dark:bg-black/30" />
        </TransitionChild>

        <TransitionChild
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0 -translate-y-2"
          enterTo="opacity-100 translate-y-0"
          leave="ease-in duration-150"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 -translate-y-2"
        >
          {/* Panel bg = gray so corners match header/footer; overflow-hidden clips edges */}
          <DialogPanel className="dark:border-dark-600 dark:bg-dark-800 relative z-10 w-full max-w-md overflow-hidden rounded-lg border border-gray-300 bg-gray-100 shadow-lg">
            {/* HEADER (gray) */}
            <div className="dark:border-dark-600 dark:bg-dark-800 border-b border-gray-300 bg-gray-100 px-4 py-3 sm:px-5">
              <div className="flex h-8 items-center justify-between">
                <DialogTitle
                  as="h3"
                  className="dark:text-dark-100 font-medium tracking-wide text-gray-800 lg:text-base"
                >
                  Select an Option{format ? ` • ${format.toUpperCase()}` : ""}
                </DialogTitle>
                <Button
                  onClick={onClose}
                  variant="flat"
                  isIcon
                  className="size-7 rounded-full"
                  aria-label="Close"
                >
                  ✕
                </Button>
              </div>
            </div>

            {/* BODY (white, **no bottom padding**) */}
            <div className="dark:bg-dark-700 bg-white px-4 pt-3 pb-3 sm:px-5">
              <p className="dark:text-dark-200 text-sm text-gray-700">
                You can now download the report with either the{" "}
                <b>default records</b> or your <b>filtered records</b>.
              </p>
              <p className="dark:text-dark-100 mt-2 text-sm font-medium text-gray-800">
                How would you like to proceed?
              </p>

              <div className="mt-3 space-y-3">
                <label className="flex items-start gap-2">
                  <input
                    type="radio"
                    name="export-scope"
                    className="mt-1"
                    checked={opts.scope === "default"}
                    onChange={() =>
                      setOpts((p) => ({ ...p, scope: "default" }))
                    }
                    autoFocus
                  />
                  <div className="dark:text-dark-100 text-sm font-medium text-gray-800">
                    Default Records{" "}
                    <span className="font-normal">(Default filter)</span>
                  </div>
                </label>

                <label className="flex items-start gap-2">
                  <input
                    type="radio"
                    name="export-scope"
                    className="mt-1"
                    checked={opts.scope === "filtered"}
                    onChange={() =>
                      setOpts((p) => ({ ...p, scope: "filtered" }))
                    }
                    disabled={!hasActiveFilters}
                  />
                  <div
                    className={`${hasActiveFilters ? "" : "opacity-60"} dark:text-dark-100 text-sm font-medium text-gray-800`}
                  >
                    Filtered Records{" "}
                    <span className="font-normal">(Custom selection)</span>
                  </div>
                </label>
              </div>

              {showAdvanced && (
                <div className="dark:border-dark-600 mt-4 space-y-3 border-t border-gray-200 pt-3">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={opts.includeHeaders}
                      onChange={(e) =>
                        setOpts((p) => ({
                          ...p,
                          includeHeaders: e.target.checked,
                        }))
                      }
                    />
                    <span className="text-sm">Include headers</span>
                  </label>

                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={opts.onlyTransferred}
                      onChange={(e) =>
                        setOpts((p) => ({
                          ...p,
                          onlyTransferred: e.target.checked,
                        }))
                      }
                    />
                    <span className="text-sm">Only transferred = Yes</span>
                  </label>
                </div>
              )}
            </div>

            {/* FOOTER (same gray as header). No white can show because body has pb-0 and panel bg is gray */}
            <div className="dark:border-dark-600 dark:bg-dark-800 flex items-center justify-end gap-2 border-t border-gray-300 bg-gray-100 px-4 py-3 sm:px-5">
              <Button
                onClick={onClose}
                variant="flat"
                className="text-xs-plus h-8 rounded-full"
              >
                Cancel
              </Button>
              <Button
                onClick={() => onConfirm(opts)}
                color="success"
                className="text-xs-plus h-8 rounded-full"
                ref={saveRef}
              >
                Download
              </Button>
            </div>
          </DialogPanel>
        </TransitionChild>
      </Dialog>
    </Transition>
  );
}
