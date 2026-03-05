import React from "react";

import Navbar from "../components/Navbar.jsx";
import Searchbar from "../components/Searchbar.jsx";
import EventFilterDropdown from "../components/EventFilterDropdown.jsx";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import EventCard from "../components/EventCard.jsx";
import Pagination from "../components/Pagination.jsx";
import RegistrationOverlay from "../components/RegisterOverlay.jsx";


const EventsPage = () => {
  const [allEvents, setAllEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showRegisterOverlay, setShowRegisterOverlay] = useState(false);
  const [filterType, setFilterType] = useState("upcoming");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const endpoint = filterType === "upcoming"
          ? `http://localhost:8000/api/v1/event/upcoming?page=${page}&limit=6`
          : `http://localhost:8000/api/v1/event/past?page=${page}&limit=6`;

        const { data } = await axios.get(endpoint, {
          withCredentials: true,
        });

        //  Defensive check
        if (data?.events && Array.isArray(data.events)) {
          setAllEvents(data.events);
          setTotalPages(data.totalPages || 1);
        } else {
          console.warn("No events array found in response:", data);
          setAllEvents([]); // fallback to empty to avoid .filter() crash
        }

        setSearchQuery(""); // clear search on new fetch
      } catch (error) {
        console.error("Error fetching events:", error);
        setAllEvents([]); // fallback to avoid crash
      }
    };

    fetchEvents();
  }, [filterType, page]);
  useEffect(() => {
    setPage(1);
  }, [filterType]);


  useEffect(() => {
    const fetchSearchResults = async () => {
      if (searchQuery.trim() === "") {
        setFilteredEvents(allEvents); // If no search, show all
        return;
      }

      try {
        const endpoint = `http://localhost:8000/api/v1/event/search?name=${encodeURIComponent(searchQuery)}`;
        const { data } = await axios.get(endpoint, {
          withCredentials: true,
        });
        console.log("Search response:", data);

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
      } catch (error) {
        console.error("Search API failed:", error);
        setFilteredEvents([]);
      }
    };

    fetchSearchResults();
  }, [searchQuery, filterType, allEvents]);






  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col gap-8">
          <header className="space-y-2">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Discover Events</h1>
            <p className="text-slate-500 font-medium italic">Find and join the best campus activities</p>
          </header>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-2">
            <Searchbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <EventFilterDropdown filterType={filterType} setFilterType={setFilterType} />
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <EventCard key={event._id} event={event} onRegisterClick={(e) => {
                  setSelectedEvent(e);
                  setShowRegisterOverlay(true);
                }} />
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-20 text-center flex flex-col items-center gap-4">
              <div className="p-4 bg-slate-50 rounded-full text-slate-300">
                <Calendar size={48} />
              </div>
              <p className="text-xl font-bold text-slate-900">No events found</p>
              <p className="text-slate-500">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </main>

      {showRegisterOverlay && selectedEvent && (
        <RegistrationOverlay
          event={selectedEvent}
          onClose={() => setShowRegisterOverlay(false)}
        />
      )}

      <div className="py-12">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
};


export default EventsPage;
