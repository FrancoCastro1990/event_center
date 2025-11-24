import { EventsExplorerService } from '../services/EventsExplorerService';
import { useEventsExplorer } from '../hooks/useEventsExplorer';
import { useEventsSearch } from '../hooks/useEventsSearch';
import { useEventsFilter } from '../hooks/useEventsFilter';
import { SearchBar, EventFilters, EventGrid } from '../components';
import { Calendar } from 'lucide-react';

// Create service instance OUTSIDE component (singleton)
const eventsExplorerService = new EventsExplorerService();

export function EventsExplorer() {
  // Data fetching hook
  const { events, loading, error } = useEventsExplorer(eventsExplorerService);

  // Filter hook
  const { selectedCategory, setSelectedCategory, filteredEvents: categoryFiltered } = useEventsFilter(events);

  // Search hook (receives filtered data from previous hook)
  const { searchTerm, setSearchTerm, filteredEvents: finalEvents } = useEventsSearch(categoryFiltered);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-error-50 text-error-700 px-6 py-4 rounded-xl border border-error-200">
          <p className="font-medium">Error al cargar eventos</p>
          <p className="text-sm mt-1">Por favor, intenta nuevamente más tarde.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <div className="bg-gradient-primary p-8 md:p-12 rounded-2xl mb-8 shadow-lg animate-fade-in">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl shadow-md">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Explorador de Eventos
            </h1>
            <p className="text-primary-100 mt-1">
              Descubre y explora eventos increíbles
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Buscar por nombre, ubicación, organizador..."
          />
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-6 mt-6">
          <div className="flex items-center gap-2">
            <span className="text-primary-100">Total de eventos:</span>
            <span className="font-bold text-white">{events.length}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary-100">Eventos encontrados:</span>
            <span className="font-bold text-white">{finalEvents.length}</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Filtrar por categoría</h2>
        <EventFilters
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      {/* Events Grid */}
      <EventGrid events={finalEvents} loading={loading} />
    </div>
  );
}
