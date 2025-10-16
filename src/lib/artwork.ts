import { supabase } from './supabase';

export interface Artwork {
  id: string;
  artist_id: string;
  gallery_id?: string;
  title: string;
  description?: string;
  category_id?: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

export async function createArtwork(
  artistId: string,
  artwork: Omit<Artwork, 'id' | 'artist_id' | 'created_at' | 'updated_at'>
): Promise<Artwork> {
  const { data, error } = await supabase
    .from('artworks')
    .insert({
      artist_id: artistId,
      ...artwork,
    })
    .select()
    .single();

  if (error) throw error;
  return data as Artwork;
}

export async function getArtwork(artworkId: string): Promise<Artwork> {
  const { data, error } = await supabase
    .from('artworks')
    .select('*')
    .eq('id', artworkId)
    .single();

  if (error) throw error;
  return data as Artwork;
}

export async function getArtworksByArtist(artistId: string): Promise<Artwork[]> {
  const { data, error } = await supabase
    .from('artworks')
    .select('*')
    .eq('artist_id', artistId);

  if (error) throw error;
  return data as Artwork[];
}

export async function getArtworksByGallery(galleryId: string): Promise<Artwork[]> {
  const { data, error } = await supabase
    .from('artworks')
    .select('*')
    .eq('gallery_id', galleryId);

  if (error) throw error;
  return data as Artwork[];
}

export async function getArtworksByCategory(categoryId: string): Promise<Artwork[]> {
  const { data, error } = await supabase
    .from('artworks')
    .select('*')
    .eq('category_id', categoryId);

  if (error) throw error;
  return data as Artwork[];
}

export async function updateArtwork(
  artworkId: string,
  updates: Partial<Artwork>
): Promise<Artwork> {
  const { data, error } = await supabase
    .from('artworks')
    .update(updates)
    .eq('id', artworkId)
    .select()
    .single();

  if (error) throw error;
  return data as Artwork;
}

export async function deleteArtwork(artworkId: string): Promise<void> {
  const { error } = await supabase
    .from('artworks')
    .delete()
    .eq('id', artworkId);

  if (error) throw error;
}

export async function searchArtworks(query: string): Promise<Artwork[]> {
  const { data, error } = await supabase
    .from('artworks')
    .select('*')
    .or(`title.ilike.%${query}%,description.ilike.%${query}%`);

  if (error) throw error;
  return data as Artwork[];
}
