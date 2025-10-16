import { supabase } from './supabase';

export interface Event {
  id: string;
  gallery_id: string;
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  created_at: string;
  updated_at: string;
}

export async function createEvent(
  galleryId: string,
  event: Omit<Event, 'id' | 'gallery_id' | 'created_at' | 'updated_at'>
): Promise<Event> {
  const { data, error } = await supabase
    .from('events')
    .insert({
      gallery_id: galleryId,
      ...event,
    })
    .select()
    .single();

  if (error) throw error;
  return data as Event;
}

export async function getEvent(eventId: string): Promise<Event> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('id', eventId)
    .single();

  if (error) throw error;
  return data as Event;
}

export async function getEventsByGallery(galleryId: string): Promise<Event[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('gallery_id', galleryId)
    .order('start_date', { ascending: true });

  if (error) throw error;
  return data as Event[];
}

export async function updateEvent(
  eventId: string,
  updates: Partial<Event>
): Promise<Event> {
  const { data, error } = await supabase
    .from('events')
    .update(updates)
    .eq('id', eventId)
    .select()
    .single();

  if (error) throw error;
  return data as Event;
}

export async function deleteEvent(eventId: string): Promise<void> {
  // First delete associated artists
  await supabase
    .from('event_artists')
    .delete()
    .eq('event_id', eventId);

  // Then delete the event
  const { error } = await supabase
    .from('events')
    .delete()
    .eq('id', eventId);

  if (error) throw error;
}

export async function addArtistToEvent(eventId: string, artistId: string): Promise<void> {
  const { error } = await supabase
    .from('event_artists')
    .insert({
      event_id: eventId,
      artist_id: artistId,
    });

  if (error) throw error;
}

export async function removeArtistFromEvent(eventId: string, artistId: string): Promise<void> {
  const { error } = await supabase
    .from('event_artists')
    .delete()
    .eq('event_id', eventId)
    .eq('artist_id', artistId);

  if (error) throw error;
}

export async function getEventArtists(eventId: string) {
  const { data, error } = await supabase
    .from('event_artists')
    .select('artist_id, profiles(id, full_name, bio)')
    .eq('event_id', eventId);

  if (error) throw error;
  return data;
}