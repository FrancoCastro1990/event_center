export const eventsExplorerKeys = {
  all: ['events-explorer'] as const,
  lists: () => [...eventsExplorerKeys.all, 'list'] as const,
  list: (filters?: string) => [...eventsExplorerKeys.lists(), { filters }] as const,
  details: () => [...eventsExplorerKeys.all, 'detail'] as const,
  detail: (id: string) => [...eventsExplorerKeys.details(), id] as const,
} as const;
