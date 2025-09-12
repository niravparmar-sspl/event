import { Badge } from "@/components/ui";
import { EllipsisHorizontalIcon } from "@heroicons/react/24/outline";
import { CellContext } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import axiosInstance from "@/utils/axios";
import DataGrid, { ColumnConfig, TableViewState } from "@/components/ui/Table/DataGrid";
import { FilterConfig } from "@/components/ui/Table/Toolbar";
import { useSearchParams } from "react-router-dom";
import { useLocaleContext } from "@/app/contexts/locale/context";
import dayjs from "dayjs";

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
    lastUpdate?: Date;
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

const columns: ColumnConfig<GPSTracker>[] = [
  {
    id: "actions",
    label: "Row Actions",
    header: "",
    cell: RowActions,
    size: 40,
    minSize: 40,
    maxSize: 40,
    enableResizing: false,
  },
  {
    id: "deviceName",
    accessorKey: "deviceName",
    label: "Name",
    header: "Name",
    cell: TrackerNameCell,
    size: 120,
    minSize: 100,
    maxSize: 160,
  },
  {
    id: "trackerID",
    accessorKey: "trackerID",
    label: "Tracker",
    header: "Tracker",
    cell: TrackerDetailsCell,
    columnGroup: ["trackerID", "trackerType", "deviceStatus", "mileage"],
    size: 180,
    minSize: 150,
    maxSize: 220,
    filterFn: "includesString",
  },
  {
    id: "vin",
    accessorKey: "vin",
    label: "Vehicle",
    header: "Vehicle",
    cell: VehicleDetailsCell,
    columnGroup: ["vin", "stockNumber", "stockNumber"],
    size: 140,
    minSize: 110,
    maxSize: 180,
    filterFn: "includesString",
  },
  {
    id: "iccid",
    accessorKey: "iccid",
    label: "SIM",
    header: "SIM",
    cell: SIMDetailsCell,
    columnGroup: ["iccid", "simStatus", "simProvider"],
    size: 160,
    minSize: 130,
    maxSize: 200,
    filterFn: "includesString",
  },
  {
    id: "eventName",
    accessorKey: "eventName",
    label: "Account",
    header: "Account",
    cell: AccountDetailsCell,
    size: 140,
    minSize: 110,
    maxSize: 180,
    filterFn: "includesString",
  },
  {
    id: "lastGPS",
    accessorKey: "lastGPS",
    label: "Last Update",
    header: "Last Update",
    cell: LastUpdateCell,
    size: 110,
    minSize: 90,
    maxSize: 140,
  },
  {
    id: "archivedOn",
    accessorKey: "archivedOn",
    label: "Archive Details",
    header: "Archive Details",
    cell: ArchiveDetailsCell,
    size: 120,
    minSize: 90,
    maxSize: 160,
  },
  {
    id: "deviceStatus",
    accessorKey: "deviceStatus",
    header: "",
    cell: () => null,
    enableHiding: false,
    enableSorting: false,
    filterFn: "includesString",
  },
  {
    id: "trackerType",
    accessorKey: "trackerType",
    header: "",
    cell: () => null,
    enableHiding: false,
    enableSorting: false,
    filterFn: "equalsString",
  },
  {
    id: "organisationType",
    accessorKey: "organisationType",
    header: "",
    cell: () => null,
    enableHiding: false,
    enableSorting: false,
    filterFn: "equalsString",
  },
  {
    id: "simStatus",
    accessorKey: "simStatus",
    header: "",
    cell: () => null,
    enableHiding: false,
    enableSorting: false,
    filterFn: (row, columnId, filterValue: string[]) => {
      if (!filterValue || filterValue.length === 0) return true; // no filter applied
      const value = row.getValue<string>(columnId);
      return filterValue.includes(value); // check if row value is in selected list
    },
  },
  {
    id: "lastUpdate",
    accessorKey: "lastUpdate",
    header: "",
    cell: () => null,
    enableHiding: false,
    enableSorting: false,
    filterFn: "inNumberRange",
  },
];

// cell components --------------------------------------------

function RowActions(props: CellContext<GPSTracker, unknown>){
    const tracker = props.row.original;
    return (
        tracker && <div className="flex justify-center"><EllipsisHorizontalIcon className="size-4.5" /></div>
    );
}

function TrackerNameCell(props: CellContext<GPSTracker, unknown>){
    const tracker = props.row.original;
    return (
        <div className="flex items-center space-x-1 min-w-0">
            <div className="text-[11px] leading-tight font-normal truncate hover:underline cursor-pointer flex-1 min-w-0 text-blue-600 dark:text-blue-400">
                {tracker.deviceName}
            </div>
        </div>
    );
}

function TrackerDetailsCell(props: CellContext<GPSTracker, unknown>){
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
                  <Badge color="success" variant="soft" className="text-[11px] px-1.5 py-0.5 whitespace-nowrap">{tracker.deviceStatus}</Badge>
              ): tracker.deviceStatus == 'Archived' ? (
                  <Badge color="warning" variant="soft" className="text-[11px] px-1.5 py-0.5 whitespace-nowrap">{tracker.deviceStatus}</Badge>
              ) : <span className="text-[11px] leading-tight text-gray-500 dark:text-dark-300">-</span>}
              <span className="text-[11px] leading-tight text-gray-200 dark:text-gray-600">|</span>
              <span className="text-[11px] leading-tight text-gray-500 dark:text-dark-300 truncate">
                  {tracker.mileage > 0 ? `${tracker.mileage.toLocaleString()} miles` : "-"}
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
            {tracker.vin || "-"}
            </div>
            <div className="text-[11px] leading-tight text-gray-500 dark:text-dark-300 truncate">
            {tracker.vin ? tracker.stockNumber ? `${tracker.stockNumber}` : "-" : ""}
            </div>
        </div>
    );
}

function SIMDetailsCell(props: CellContext<GPSTracker, unknown>) {
    const tracker = props.row.original;
    return (
        <div className="space-y-1 min-w-0">
            <div className="text-[11px] leading-tight font-medium text-gray-800 dark:text-dark-50 truncate">
            {tracker.iccid ? tracker.iccid : "-"}
            </div>
            <div className="flex items-center space-x-1 flex-wrap gap-y-1">
                {
                  tracker.simStatus == "Activated" ? (
                    <Badge color="success" variant="soft" className="text-[11px] px-1.5 py-0.5 whitespace-nowrap">
                      {tracker.simStatus}
                    </Badge>
                  ) : tracker.simStatus == "Deactivated" ? (
                    <Badge color="warning" variant="soft" className="text-[11px] px-1.5 py-0.5 whitespace-nowrap">
                      {tracker.simStatus}
                    </Badge>
                  ) : (
                    <Badge color="warning" variant="soft" className="text-[11px] px-1.5 py-0.5 whitespace-nowrap">
                      Unknown
                    </Badge>
                  )
                }
              <span className="text-[11px] leading-tight text-gray-200 dark:text-gray-600">|</span>
              <span className="text-[11px] leading-tight text-gray-500 dark:text-dark-300 truncate">
                  {tracker.simProvider ? tracker.simProvider : "-"}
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
    const { locale } = useLocaleContext();
    const date = tracker?.lastGPS ? dayjs(tracker.lastGPS).locale(locale).format("DD MMM YYYY hh:mm A") : "-";
    return (
        date
    );
}

function ArchiveDetailsCell(props: CellContext<GPSTracker, unknown>) {
  const tracker = props.row.original;

  return (
      <div className="text-[11px] leading-tight text-gray-800 dark:text-dark-50 font-normal min-w-0">
        {tracker.archivedOn ? (
          <div className="space-y-1">
            <div className="text-[11px] leading-tight font-medium text-gray-700 dark:text-dark-100 truncate" title={"System"}>
              {"System"}
            </div>
            <div className="text-[11px] leading-tight text-gray-500 dark:text-dark-300 truncate" title={tracker.archivedOn}>
              {tracker.archivedOn}
            </div>
          </div>
        ) : (
          <div className="flex items-center">
            <span>-</span>
          </div>
        )}
      </div>
  );
}

// Filter Config-------------------------------------------

const filterConfig: FilterConfig[] = [
    {
        id: "deviceStatus",
        title: "Tracker Status",
        type: "select",
        columnId: "deviceStatus",
        selectedValue: undefined,
        defaultValue: "",
        options: [
            { label: "All", value: -1 },
            { label: "Active", value: 1 },
            { label: "Archived", value: 0 },
        ]
    },
    {
        id: "trackerType",
        title: "Tracker Type",
        type: "select",
        columnId: "trackerType",
        selectedValue: undefined,
        defaultValue: "",
        options: [
            { label: "All", value: "" },
            { label: "EF420", value: "EF420" },
            { label: "EF425", value: "EF425" },
            { label: "EF525", value: "EF525" },
            { label: "EF530", value: "EF530" },
            { label: "EF532", value: "EF532" },
            { label: "EF533", value: "EF533" },
        ]
    },
    {
        id: "customerType",
        title: "Customer Type",
        type: "select",
        columnId: "organisationType",
        selectedValue: undefined,
        defaultValue: "",
        options: [
            { label: "All", value: "" },
            { label: "Dealer", value: "Dealer" },
            { label: "Consumer", value: "SyncAutoConsumer" },
        ]
    },
    {
        id: "simStatus",
        title: "SIM Status",
        type: "select",
        columnId: "simStatus",
        selectedValue: undefined,
        defaultValue: "",
        options: [
            { label: "All", value: "" },
            { label: "Unknown", value: "Unknown" },
            { label: "Activated", value: "activated" },
            { label: "Deactivated", value: "deactivated" },
        ]
    },
    {
        id: "lastUpdate",
        title: "Last Update",
        type: "daterange",
        columnId: "lastUpdate",
        selectedValue: undefined,
        defaultValue: "",
        options: []
    },
]

const deepSearchColumns = ["deviceName", "stockNumber", "vin"];
const initialPagination = {pageIndex: 2, pageSize:25};

// set intial column visibility----------------------------
const initialColumnVisibility = Object.fromEntries(
  columns.filter(col => col.enableHiding === false)
          .map(col => [col.id, false])
);

// GPSTrackerList Component------------------------------------

export default function GPSTrackerList() {
    const [data, setData] = useState<{ records: GPSTracker[], rowCount: number }>({ records: [], rowCount: 0 });
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();
    const [filterData, setFilterData] = useState<Record<string, any>>({});

    // Set initial filter values from URL parameters
    const simStatus = searchParams.get('simStatus');
    filterConfig.find(f => f.id === 'simStatus')!.selectedValue = simStatus || undefined;

    // Don't Call fetchData() Method when ServerSide Pagination is enabled --------------------------

    // useEffect(() => {
    //     fetchData();
    // },[])


    const fetchData = async (tableViewState? : TableViewState) => {
        try {
            setLoading(true);

            const requestBody = {
              filter: {
                pageSize: tableViewState?.pageSize ? tableViewState.pageSize : initialPagination.pageSize,
                pageIndex: tableViewState?.pageIndex ? tableViewState.pageIndex : initialPagination.pageIndex,
                searchBy:  tableViewState?.searchBy ? tableViewState.searchBy : "",
                sortCol: tableViewState?.sortCol ? tableViewState.sortCol : "",
                sortDir: tableViewState?.sortDir ? tableViewState.sortDir : true,
                totalCount: tableViewState?.totalCount ? tableViewState.totalCount : 0,
                filteredTotalCount: tableViewState?.filteredTotalCount ? tableViewState.filteredTotalCount : 0
              },
              isActive: true,
              orgType: "",
              simStatus: filterData?.simStatus ? filterData.simStatus : "All",
              deviceSource: "",
              deviceStatus: filterData?.deviceStatus != undefined ? filterData.deviceStatus : "-1",
              dealerOrgId: 0,
              vehicleRepoStatus: "All",
              trackerType: filterData?.trackerType ? filterData.trackerType : ""
            };

            const response = await axiosInstance.post(
              "https://efapi-test.azurewebsites.net/WebApi/Device/DeviceList",
              requestBody,
              {
                headers: {
                  "Content-Type": "application/json"
                }
              }
            );
            // Extract the actual GPS tracker array from the nested data property
            const gpsTrackerData:GPSTracker[] = (response.data?.data || []).map((item: GPSTracker) => ({
              ...item,
              lastUpdate: new Date(item.lastGPS),
            }));
            setData({ records: gpsTrackerData, rowCount: response.data?.recordsTotal || 0 });
        } catch (error) {
            console.error("Error fetching GPS tracker data:", error);
            setData({records: [], rowCount : 0 });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-4 transition-content w-full pb-5">
            <DataGrid<GPSTracker>
                tablekey="REPORT_GPS_TRACKER_LIST"
                title="GPS Tracker List"
                columns={columns}
                data={data.records}
                filterConfig={filterConfig}
                loading={loading}
                enableColumnResizing={true}
                enableSorting={true}
                enableFiltering={true}
                enablePagination={true}
                enableExport={true}
                emptyMessage="No GPS trackers found"
                initialColumnVisibility={{...initialColumnVisibility}}
                initialPagination={initialPagination}
                enableDeepSearch={true}
                deepSearchColumns={deepSearchColumns}
                filterData={filterData}
                setFilterData={setFilterData}
                loadData={fetchData}
                enableServerSidePagination={true}
                rowCount={data.rowCount}
            />
        </div>
    );
}