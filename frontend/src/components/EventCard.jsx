import React from 'react';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

const EventCard = ({ event, user, onRegisterClick, onShowParticipantsClick }) => {
  const now = new Date();
  const eventDate = new Date(event.date);
  const deadline = new Date(event.deadline);

  const isPast = now >= eventDate;
  const isFull = event.participants.length >= event.maxParticipants;
  const isClosed = now > deadline;

  const showRegisterButton = !isPast && !isClosed && !isFull;

  const handleRegisterClick = () => {
    onRegisterClick(event);
  };

  const handleShowParticipantsClick = () => {
    onShowParticipantsClick(event);
  };

  return (
    <div className="glass-card p-6 rounded-3xl space-y-4 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
      {/* Status Badge */}
      <div className="absolute top-4 right-4 capitalize text-[10px] font-bold tracking-widest px-2 py-1 rounded-full border">
        {isPast ? (
          <span className="text-slate-400 border-slate-200 bg-slate-50">Expired</span>
        ) : isClosed ? (
          <span className="text-amber-500 border-amber-200 bg-amber-50">Closed</span>
        ) : isFull ? (
          <span className="text-red-500 border-red-200 bg-red-50">Full</span>
        ) : (
          <span className="text-green-500 border-green-200 bg-green-50 uppercase">Active</span>
        )}
      </div>

      <div className="space-y-1">
        <h2 className="font-bold text-xl text-slate-900 group-hover:text-primary-600 transition-colors uppercase tracking-tight">
          {event.name}
        </h2>
        <div className="flex items-center gap-2 text-slate-400">
          <Calendar size={14} />
          <p className="text-xs font-medium uppercase tracking-wider">
            {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </div>

      <p className="text-slate-600 line-clamp-2 text-sm leading-relaxed italic">
        {event.description}
      </p>

      <div className="pt-4 space-y-2.5 border-t border-slate-100">
        <div className="flex items-center gap-3 text-slate-500">
          <div className="p-1.5 bg-slate-50 rounded-lg">
            <MapPin size={14} className="text-primary-500" />
          </div>
          <span className="text-sm font-medium">{event.location}</span>
        </div>

        <div className="flex items-center gap-3 text-slate-500">
          <div className="p-1.5 bg-slate-50 rounded-lg">
            <Users size={14} className="text-accent-600" />
          </div>
          <span className="text-sm font-medium">
            {event.participants.length} / {event.maxParticipants} <span className="text-slate-400 font-normal">Registered</span>
          </span>
        </div>

        {!isPast && (
          <div className="flex items-center gap-3 text-slate-500">
            <div className="p-1.5 bg-slate-50 rounded-lg">
              <Clock size={14} className="text-amber-500" />
            </div>
            <span className="text-sm font-medium">
              Ends {new Date(event.deadline).toLocaleDateString()}
            </span>
          </div>
        )}
      </div>

      <div className="pt-2">
        {user?.role === 'admin' ? (
          <button
            className="w-full btn-primary bg-slate-900 hover:bg-black"
            onClick={handleShowParticipantsClick}
          >
            Manage Participants
          </button>
        ) : (
          <>
            {showRegisterButton && (
              <button
                className="w-full btn-primary"
                onClick={handleRegisterClick}
              >
                Register Spot
              </button>
            )}
            {!showRegisterButton && !isPast && (
              <button className="w-full btn-secondary cursor-not-allowed opacity-60" disabled>
                Registration Unavailable
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default EventCard;
