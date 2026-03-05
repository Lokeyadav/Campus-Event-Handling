import React, { useEffect, useState } from "react";
import { Plus, Calendar } from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Searchbar from "../components/Searchbar.jsx";
import EventFilterDropdown from "../components/EventFilterDropdown.jsx";
import AddEventOverlay from "../components/AddEventOverlay.jsx";
import ParticipantsOverlay from "../components/ParticipantsOverlay.jsx";
import Pagination from "../components/Pagination.jsx";
import axios from "axios";
import AdminEventCard from "../components/AdminEventCard.jsx";

const AdminEventsPage = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [filterType, setFilterType] = useState("upcoming");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showAddOverlay, setShowAddOverlay] = useState(false);
  const [selectedEventParticipants, setSelectedEventParticipants] = useState(null);

  // Fetch Events by type (upcoming/past)
  const fetchEvents = async () => {
    try {
      const endpoint =
        filterType === "upcoming"
          ? `http://localhost:8000/api/v1/event/upcoming?page=${page}&limit=6`
          : `http://localhost:8000/api/v1/event/past?page=${page}&limit=6`;

      const { data } = await axios.get(endpoint, { withCredentials: true });

      if (data?.events && Array.isArray(data.events)) {
        setEvents(data.events);
        setFilteredEvents(data.events); // initial filter
        setTotalPages(data.totalPages || 1);
      } else {
        setEvents([]);
        setFilteredEvents([]);
      }
    } catch (error) {
      console.error("Error fetching admin events:", error);
      setEvents([]);
      setFilteredEvents([]);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [filterType, page]);

  useEffect(() => {
    setPage(1); // reset page on filter change
  }, [filterType]);

  // Search Filtering
  useEffect(() => {
    const runSearch = async () => {
      if (!searchQuery.trim()) {
        setFilteredEvents(events);
        return;
      }

      try {
        const endpoint = `http://localhost:8000/api/v1/event/search?name=${encodeURIComponent(
          searchQuery
        )}`;
        const { data } = await axios.get(endpoint, { withCredentials: true });

        if (data?.event && Array.isArray(data.event)) {
          const now = new Date();
          const filtered = data.event.filter((e) =>
            filterType === "upcoming"
              ? new Date(e.date) >= now
              : new Date(e.date) < now
          );
          setFilteredEvents(filtered);
        } else {
          setFilteredEvents([]);
        }
      } catch (err) {
        console.error("Search error:", err);
        setFilteredEvents([]);
      }
    };

    runSearch();
  }, [searchQuery, filterType, events]);

  const handleShowParticipants = (event) => {
    setSelectedEventParticipants(event);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col gap-8">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Event Management</h1>
              <p className="text-slate-500 font-medium italic">Control and monitor campus activities</p>
            </div>

            <button
              onClick={() => setShowAddOverlay(true)}
              className="btn-primary flex items-center justify-center gap-2 group"
            >
              <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
              <span>Create Event</span>
            </button>
          </header>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-2">
            <Searchbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <EventFilterDropdown filterType={filterType} setFilterType={setFilterType} />
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <AdminEventCard
                  key={event._id}
                  event={event}
                  onShowParticipants={() => handleShowParticipants(event)}
                />
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-20 text-center flex flex-col items-center gap-4">
              <div className="p-4 bg-slate-50 rounded-full text-slate-300">
                <Calendar size={48} />
              </div>
              <p className="text-xl font-bold text-slate-900">No events found</p>
              <p className="text-slate-500">Time to create a new one?</p>
            </div>
          )}
        </div>
      </main>

      {showAddOverlay && (
        <AddEventOverlay onClose={() => setShowAddOverlay(false)} onEventAdded={fetchEvents} />
      )}

      {selectedEventParticipants && (
        <ParticipantsOverlay
          event={selectedEventParticipants}
          onClose={() => setSelectedEventParticipants(null)}
        />
      )}

      <div className="py-12">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>

      {/* Floating Action Button (Alternative for mobile) */}
      <button
        className="md:hidden fixed bottom-8 right-8 w-14 h-14 bg-primary-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50"
        onClick={() => setShowAddOverlay(true)}
      >
        <Plus size={28} />
      </button>
    </div>
  );
};


export default AdminEventsPage;
