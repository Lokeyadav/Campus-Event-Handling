import React from "react";
import { Calendar, MapPin, Users, Info } from "lucide-react";

const AdminEventCard = ({ event, onShowParticipants }) => {
  const start = new Date(event.date);

  return (
    <div className="glass-card p-6 rounded-3xl space-y-4 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
      <div className="absolute top-4 right-4 bg-primary-50 text-primary-600 text-[10px] font-bold tracking-widest px-2 py-1 rounded-full border border-primary-100 uppercase">
        Admin View
      </div>

      <div className="space-y-1">
        <h3 className="font-bold text-xl text-slate-900 group-hover:text-primary-600 transition-colors uppercase tracking-tight">
          {event.name}
        </h3>
        <div className="flex items-center gap-2 text-slate-400">
          <Calendar size={14} />
          <p className="text-xs font-medium uppercase tracking-wider">
            {start.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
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
            {event.participants?.length || 0} / {event.maxParticipants || 0} <span className="text-slate-400 font-normal">Joined</span>
          </span>
        </div>
      </div>

      <div className="pt-2">
        <button
          onClick={() => onShowParticipants(event)}
          className="w-full btn-primary bg-slate-900 hover:bg-black"
        >
          Manage Participants
        </button>
      </div>
    </div>
  );
};

export default AdminEventCard;

