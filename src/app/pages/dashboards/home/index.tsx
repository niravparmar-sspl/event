// Import Dependencies
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

// Local Imports
import { Highlight } from "@/components/shared/Highlight";
import { Page } from "@/components/shared/Page";
import { Card, Badge } from "@/components/ui";
import { MapPinIcon } from "@heroicons/react/20/solid";
const basePath = import.meta.env.BASE_URL;
const dealers = [
  {
    id: 1,
    name: "Jaguar Auto",
    location: "Los Angeles, CA, USA",
    logo: `${basePath}images/Delears/GetEventLogo-bgremove.png`,
    status: "operational",
    statusText: "Operational"
  },
  {
    id: 2,
    name: "Porsche Auto",
    location: "San Francisco, CA, USA",
    logo: `${basePath}images/Delears/GetEventLogo.jpg`,
    status: "not-operational",
    statusText: "Not Operational"
  },
  {
    id: 3,
    name: "Volvo",
    location: "Central Park, New York, NY, USA",
    logo: `${basePath}images/Delears/GetEventLogo1.png`,
    status: "operational",
    statusText: "Operational"
  },
  {
    id: 4,
    name: "GVK-Dealer's",
    location: "USS Midway Museum, North Drive",
    logo: `${basePath}images/Delears/GetEventLogo2.png`,
    status: "operational",
    statusText: "Operational"
  },
  {
    id: 5,
    name: "Test dealer ast",
    location: "Ahmedabad, Gujarat, India",
    logo: `${basePath}images/Delears/GetEventLogo3.png`,
    status: "operational",
    statusText: "Operational"
  },
  {
    id: 6,
    name: "Test dealer ast",
    location: "Ahmedabad, Gujarat, India",
    logo: `${basePath}images/Delears/GetEventLogo.jpg`,
    status: "operational",
    statusText: "Operational"
  },
  {
    id: 7,
    name: "Test dealer ast",
    location: "Ahmedabad, Gujarat, India",
    logo: `${basePath}images/Delears/GetEventLogo3.png`,
    status: "operational",
    statusText: "Operational"
  },
  {
    id: 8,
    name: "Test dealer ast",
    location: "Ahmedabad, Gujarat, India",
    logo: `${basePath}images/Delears/GetEventLogo2.png`,
    status: "operational",
    statusText: "Operational"
  }
];

// ----------------------------------------------------------------------

export default function Events() {
  const navigate = useNavigate();
  const [events] = useState(dealers);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);
  //const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleEventClick = (id: number) => {
    setSelectedEvent(id);
    // Navigate to map page after brief animation
    setTimeout(() => {
      navigate(`/dashboards/map/${id}`);
    }, 300);
  };

  if (loading) {
    return (
      <Page title="Events Dashboard">
        <div className="transition-content mt-5 px-(--margin-x) pb-8 lg:mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="h-50 bg-gray-200 dark:bg-dark-600 rounded-lg animate-pulse"
              />
            ))}
          </div>
        </div>
      </Page>
    );
  }

  return (
    <Page title="Events Dashboard">
      <div className="transition-content mt-5 px-(--margin-x) pb-8 lg:mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {events.map((dealer, index) => (
            <div
              key={dealer.id}
              className="relative animate-fade-in"
              style={{ 
                animationDelay: `${index * 100}ms`,
                animationFillMode: 'both'
              }}
              //onMouseEnter={() => setHoveredCard(dealer.id)}
              //onMouseLeave={() => setHoveredCard(null)}
            >
              <Card 
                className={`flex items-center grow flex-col p-4 sm:p-5 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 ${
                  selectedEvent === dealer.id 
                    ? 'ring-2 ring-primary-500 ring-offset-2 scale-105' 
                    : 'hover:shadow-xl hover:shadow-primary-800/10'
                }`}
                onClick={() => handleEventClick(dealer.id)}
              >
                {/* Status Badge - Only show for Not Operational */}
                {dealer.status === "not-operational" && (
                  <div className="absolute top-3 right-3 z-10">
                    <Badge 
                      color="error"
                    >
                      {dealer.statusText}
                    </Badge>
                  </div>
                )}

                {/* Header with Title */}
                <div className="w-full mb-3">
                  <h3 
                    className="dark:text-dark-100 text-base font-medium text-gray-800 transition-colors duration-200 hover:text-primary-600"
                  >
                    <Highlight query={''}>{dealer.name}</Highlight>
                  </h3>
                </div>

                {/* Logo with hover effect */}
                <div className="relative overflow-hidden rounded-sm transition-transform duration-300 hover:scale-110 mb-4">
                  <img
                    alt={dealer.name}
                    src={dealer.logo}
                    className="h-20 w-auto transition-transform duration-300"
                  />
                </div>

                {/* Divider */}
                <div 
                  className="mb-4 h-px bg-gray-200 dark:bg-dark-500 w-full animate-expand"
                  style={{ animationDelay: `${index * 100 + 300}ms` }}
                />

                {/* Location */}
                <div className="flex items-center justify-left w-full">
                  <div 
                    className="text-primary-500 dark:text-primary-400 flex size-6 shrink-0 items-center justify-center rounded-lg transition-transform duration-500 hover:rotate-360"
                  >
                    <MapPinIcon className="text-gray-500 dark:text-dark-100 size-5" />
                  </div>
                  <div>
                    <h3 className="text-gray-500 dark:text-dark-100 text-sm font-medium pl-2">
                      {dealer.location}
                    </h3>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

    </Page>
  );
} 