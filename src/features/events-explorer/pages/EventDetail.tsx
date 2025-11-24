import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useEventDetail } from '../hooks/useEventDetail';
import {
  EventDetailHeader,
  EventDetailInfo,
  EventDetailStats,
  EventDetailDescription,
  EventDetailTags,
} from '../components';

export function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, loading, error } = useEventDetail(id || '');

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-8">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-neutral-600">Cargando detalles del evento...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-error-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Error al cargar el evento</h2>
          <p className="text-neutral-600 mb-6">{error.message}</p>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a Eventos
          </Link>
        </div>
      </div>
    );
  }

  // Not found state
  if (!data?.event) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-warning-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🔍</span>
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Evento no encontrado</h2>
          <p className="text-neutral-600 mb-6">
            El evento que buscas no existe o ha sido eliminado.
          </p>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a Eventos
          </Link>
        </div>
      </div>
    );
  }

  const event = data.event;

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a Eventos
        </Link>

        {/* Content */}
        <div className="space-y-6">
          {/* Header with image and title */}
          <EventDetailHeader event={event} />

          {/* Grid Layout for Info and Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Info and Description */}
            <div className="lg:col-span-2 space-y-6">
              <EventDetailInfo event={event} />
              <EventDetailDescription event={event} />
              <EventDetailTags event={event} />
            </div>

            {/* Right Column: Stats */}
            <div className="lg:col-span-1">
              <EventDetailStats event={event} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
