import { Badge } from '@/components/ui';
import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline';
import { CellContext, ColumnDef } from '@tanstack/react-table';
import { useMemo, useState } from 'react';
import DataGrid from '@/components/ui/Table/DataGrid';
import { FilterConfig } from '@/components/ui/Table/Toolbar';
import { useSearchParams } from 'react-router-dom';
import { useGetReportListQuery } from '@/apis/reportApi';


interface GPSTracker {
  trackerItemID: number;
  deviceName: string;
  linkedDeviceID?: string;
  vin?: string;
  trackerID: string;
  deviceID: string;
  phoneNumber: string;
  imei: string;
  trackerType: string;
  organisationName: string;
  eventID: number;
  eventName: string;
  lastGPS: string;
  isArchived?: boolean;
  iccid?: string;
  simStatus: string;
  deviceStatus: string;
  mileage: number;
  simProvider: string;
  archivedOn: string;
  organisationID: number;
  organisationType: string;
  stockNumber?: string;
  vehicleRecoveryID?: string;
  repossessionStatus?: string;
  stolenStatus?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Columns
// ─────────────────────────────────────────────────────────────────────────────
const columns: ColumnDef<GPSTracker>[] = [
  {
    id: 'actions',
    label: 'Row Actions',
    header: '',
    cell: RowActions,
    size: 40,
    minSize: 40,
    maxSize: 40,
    enableResizing: false,
  },
  {
    id: 'deviceName',
    accessorKey: 'deviceName',
    label: 'Name',
    header: 'Name',
    cell: TrackerNameCell,
    size: 120,
    minSize: 100,
    maxSize: 160,
  },
  {
    id: 'trackerID',
    accessorKey: 'trackerID',
    label: 'Tracker',
    header: 'Tracker',
    cell: TrackerDetailsCell,
    size: 180,
    minSize: 150,
    maxSize: 220,
    filterFn: 'includesString',
  },
  {
    id: 'vin',
    accessorKey: 'vin',
    label: 'Vehicle',
    header: 'Vehicle',
    cell: VehicleDetailsCell,
    size: 140,
    minSize: 110,
    maxSize: 180,
    filterFn: 'includesString',
  },
  {
    id: 'iccid',
    accessorKey: 'iccid',
    label: 'SIM',
    header: 'SIM',
    cell: SIMDetailsCell,
    size: 160,
    minSize: 130,
    maxSize: 200,
    filterFn: 'includesString',
  },
  {
    id: 'eventName',
    accessorKey: 'eventName',
    label: 'Account',
    header: 'Account',
    cell: AccountDetailsCell,
    size: 140,
    minSize: 110,
    maxSize: 180,
    filterFn: 'includesString',
  },
  {
    id: 'lastGPS',
    accessorKey: 'lastGPS',
    label: 'Last Update',
    header: 'Last Update',
    cell: LastUpdateCell,
    size: 110,
    minSize: 90,
    maxSize: 140,
  },
  {
    id: 'archivedOn',
    accessorKey: 'archivedOn',
    label: 'Archive Details',
    header: 'Archive Details',
    cell: ArchiveDetailsCell,
    size: 120,
    minSize: 90,
    maxSize: 160,
  },
  {
    id: 'deviceStatus',
    accessorKey: 'deviceStatus',
    header: '',
    cell: () => null,
    enableHiding: true,
    enableSorting: false,
    filterFn: 'includesString',
  },
  {
    id: 'trackerType',
    accessorKey: 'trackerType',
    header: '',
    cell: () => null,
    enableHiding: true,
    enableSorting: false,
    filterFn: 'equalsString',
  },
  {
    id: 'organisationType',
    accessorKey: 'organisationType',
    header: '',
    cell: () => null,
    enableHiding: true,
    enableSorting: false,
    filterFn: 'equalsString',
  },
  {
    id: 'simStatus',
    accessorKey: 'simStatus',
    header: '',
    cell: () => null,
    enableHiding: true,
    enableSorting: false,
    filterFn: (row, columnId, filterValue: string[]) => {
      if (!filterValue || filterValue.length === 0) return true;
      const value = row.getValue<string>(columnId);
      return filterValue.includes(value);
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Cell components
// ─────────────────────────────────────────────────────────────────────────────
function BasicTextCell({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] leading-tight text-gray-800 dark:text-dark-50 font-normal truncate">
      {children || '-'}
    </div>
  );
}

function RowActions(props: CellContext<GPSTracker, unknown>) {
  const tracker = props.row.original;
  return (
    tracker && (
      <div className="flex justify-center">
        <EllipsisHorizontalIcon className="size-4.5" />
      </div>
    )
  );
}

function TrackerNameCell(props: CellContext<GPSTracker, unknown>) {
  const tracker = props.row.original;
  return (
    <div className="flex items-center space-x-1 min-w-0">
      <div className="text-[11px] leading-tight font-normal truncate hover:underline cursor-pointer flex-1 min-w-0 text-blue-600 dark:text-blue-400">
        {tracker.deviceName}
      </div>
    </div>
  );
}

function TrackerDetailsCell(props: CellContext<GPSTracker, unknown>) {
  const tracker = props.row.original;
  return (
    <div className="space-y-1 min-w-0">
      <div className="text-[11px] leading-tight font-medium text-gray-800 dark:text-dark-50 truncate">
        {tracker.trackerID}
      </div>
      <div className="flex items-center space-x-1 flex-wrap gap-y-1">
        <span className="text-[11px] leading-tight text-gray-500 dark:text-dark-300 truncate">
          {tracker.trackerType}
        </span>
        <span className="text-[11px] leading-tight text-gray-200 dark:text-gray-600">|</span>
        {tracker.deviceStatus == 'Active' ? (
          <Badge color="success" variant="soft" className="text-[11px] px-1.5 py-0.5 whitespace-nowrap">
            {tracker.deviceStatus}
          </Badge>
        ) : (
          tracker.deviceStatus == 'Inactive' && (
            <Badge color="warning" variant="soft" className="text-[11px] px-1.5 py-0.5 whitespace-nowrap">
              {tracker.deviceStatus}
            </Badge>
          )
        )}
        <span className="text-[11px] leading-tight text-gray-200 dark:text-gray-600">|</span>
        <span className="text-[11px] leading-tight text-gray-500 dark:text-dark-300 truncate">
          {tracker.mileage > 0 ? `${tracker.mileage.toLocaleString()}mi` : '0mi'}
        </span>
      </div>
    </div>
  );
}

function VehicleDetailsCell(props: CellContext<GPSTracker, unknown>) {
  const tracker = props.row.original;
  return (
    <div className="space-y-1 min-w-0">
      <div className="text-[11px] leading-tight font-medium text-gray-800 dark:text-dark-50 truncate">
        {tracker.vin || '-'}
      </div>
      <div className="text-[11px] leading-tight text-gray-500 dark:text-dark-300 truncate">
        {tracker.vin ? (tracker.stockNumber ? `${tracker.stockNumber}` : '-') : ''}
      </div>
    </div>
  );
}

function SIMDetailsCell(props: CellContext<GPSTracker, unknown>) {
  const tracker = props.row.original;
  return (
    <div className="space-y-1 min-w-0">
      <div className="text-[11px] leading-tight font-medium text-gray-800 dark:text-dark-50 truncate">
        {tracker.iccid}
      </div>
      <div className="flex items-center space-x-1 flex-wrap gap-y-1">
        {tracker.simStatus == 'Activated' ? (
          <Badge color="success" variant="soft" className="text-[11px] px-1.5 py-0.5 whitespace-nowrap">
            {tracker.simStatus}
          </Badge>
        ) : tracker.simStatus == 'Deactivated' ? (
          <Badge color="warning" variant="soft" className="text-[11px] px-1.5 py-0.5 whitespace-nowrap">
            {tracker.simStatus}
          </Badge>
        ) : tracker.simStatus == 'Unknown' ? (
          <Badge color="warning" variant="soft" className="text-[11px] px-1.5 py-0.5 whitespace-nowrap">
            {tracker.simStatus}
          </Badge>
        ) : (
          '-'
        )}
        <span className="text-[11px] leading-tight text-gray-200 dark:text-gray-600">|</span>
        <span className="text-[11px] leading-tight text-gray-500 dark:text-dark-300 truncate">
          {tracker.simProvider}
        </span>
      </div>
    </div>
  );
}

function AccountDetailsCell(props: CellContext<GPSTracker, unknown>) {
  const tracker = props.row.original;
  const isSyncAutoConsumer = tracker.organisationType === 'SyncAutoConsumer';

  const handleAccountClick = () => {
    if (isSyncAutoConsumer) {
      console.log('Navigating to account:', tracker.eventName);
    }
  };

  return (
    <div className="space-y-1 min-w-0">
      <div
        className={`text-[11px] leading-tight font-medium truncate ${
          isSyncAutoConsumer
            ? 'text-blue-600 dark:text-blue-400 hover:underline cursor-pointer'
            : 'text-gray-800 dark:text-dark-50'
        }`}
        onClick={handleAccountClick}
        title={tracker.eventName}
      >
        {tracker.eventName}
      </div>
      <div className="text-[11px] leading-tight text-gray-500 dark:text-dark-300 truncate" title={tracker.organisationName}>
        {tracker.organisationName}
      </div>
    </div>
  );
}

function LastUpdateCell(props: CellContext<GPSTracker, unknown>) {
  const tracker = props.row.original;
  return <BasicTextCell>{tracker.lastGPS}</BasicTextCell>;
}

function ArchiveDetailsCell(props: CellContext<GPSTracker, unknown>) {
  const tracker = props.row.original;
  return (
    <div className="text-[11px] leading-tight text-gray-800 dark:text-dark-50 font-normal min-w-0">
      {tracker.archivedOn ? (
        <div className="space-y-1">
          <div className="text-[11px] leading-tight font-medium text-gray-700 dark:text-dark-100 truncate" title="System">
            System
          </div>
          <div className="text-[11px] leading-tight text-gray-500 dark:text-dark-300 truncate" title={tracker.archivedOn}>
            {tracker.archivedOn}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center text-gray-400 dark:text-dark-400">
          <span>-</span>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Filter Config (base)
// ─────────────────────────────────────────────────────────────────────────────
const baseFilterConfig: FilterConfig[] = [
  {
    id: 'trackerStatus',
    title: 'Tracker Status',
    type: 'text',
    columnId: 'deviceStatus',
    selectedValue: undefined,
    defaultValue: '',
    options: [
      { label: 'All', value: '' },
      { label: 'Active', value: 'Active' },
      { label: 'Archived', value: 'Archived' },
    ],
  },
  {
    id: 'trackerType',
    title: 'Tracker Type',
    type: 'select',
    columnId: 'trackerType',
    selectedValue: undefined,
    defaultValue: '',
    options: [
      { label: 'All', value: '' },
      { label: 'EF420', value: 'EF420' },
      { label: 'EF425', value: 'EF425' },
      { label: 'EF525', value: 'EF525' },
      { label: 'EF530', value: 'EF530' },
      { label: 'EF532', value: 'EF532' },
      { label: 'EF533', value: 'EF533' },
    ],
  },
  {
    id: 'customerType',
    title: 'Customer Type',
    type: 'select',
    columnId: 'organisationType',
    selectedValue: undefined,
    defaultValue: '',
    options: [
      { label: 'All', value: '' },
      { label: 'Dealer', value: 'Dealer' },
      { label: 'Consumer', value: 'SyncAutoConsumer' },
    ],
  },
  {
    id: 'simStatus',
    title: 'SIM Status',
    type: 'multiselect',
    columnId: 'simStatus',
    selectedValue: undefined,
    defaultValue: '',
    options: [
      { label: 'All', value: '' },
      { label: 'Unknown', value: 'Unknown' },
      { label: 'Activated', value: 'Activated' },
      { label: 'Deactivated', value: 'Deactivated' },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Page Component (RTK Query, server-side pagination + filters)
// ─────────────────────────────────────────────────────────────────────────────
export default function GPSTrackerList() {
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const pageSize = 25;

  // clone base filters and hydrate from URL
  const filterConfig: FilterConfig[] = useMemo(() => {
    const cloned = baseFilterConfig.map((f) => ({
      ...f,
      options: f.options?.map((o) => ({ ...o })),
    }));
    const urlSim = searchParams.get('simStatus');
    const sim = cloned.find((f) => f.id === 'simStatus');
    if (sim) sim.selectedValue = urlSim || undefined;
    return cloned;
  }, [searchParams]);

  // build server params from filter config
const serverFilters = useMemo(() => {
  const params: Record<string, unknown> = {};

  for (const f of filterConfig) {
    const key = f.columnId;            // string | undefined
    if (!key) continue;                // ⟵ guard: skip if columnId is missing

    const raw =
      f.selectedValue ??
      (f.type === 'multiselect' ? [] : f.defaultValue ?? undefined);

    if (f.type === 'multiselect') {
      const arr = Array.isArray(raw)
        ? raw
        : typeof raw === 'string' && raw
        ? raw.split(',')
        : [];

      if (arr.length) params[key] = arr;
    } else if (raw !== undefined && raw !== '') {
      params[key] = raw;
    }
  }

  return params;
}, [filterConfig]);


  // fetch via RTK Query
  const { data, isLoading, isFetching, error } = useGetReportListQuery({
    url: 'https://efapi-test.azurewebsites.net/tracksafe/checkDevice',
    page,
    limit: pageSize,
    sort: '-archivedOn',
    filters: serverFilters,
  });

  const rows = (data?.items ?? []) as GPSTracker[];

  return (
    <div className="space-y-4">
      <DataGrid<GPSTracker>
        title="GPS Tracker List"
        columns={columns}
        data={rows}
        filterConfig={filterConfig}
        loading={isLoading || isFetching}
        enableColumnResizing
        enableSorting
        enableFiltering
        enablePagination
        pageSize={pageSize}
        //onPageChange={setPage}
        emptyMessage={error ? 'Failed to load' : 'No GPS trackers found'}
        initialColumnVisibility={{
          deviceStatus: false,
          organisationType: false,
          simStatus: false,
          trackerType: false,
        }}
      />
    </div>
  );
}
