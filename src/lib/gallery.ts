import { supabase } from './supabase';

export interface Gallery {
  id: string;
  owner_id: string;
  name: string;
  description?: string;
  address?: string;
  website?: string;
  default_language: 'de' | 'en' | 'nl' | 'sv';
  created_at: string;
  updated_at: string;
}

export async function createGallery(
  ownerId: string,
  gallery: Omit<Gallery, 'id' | 'owner_id' | 'created_at' | 'updated_at'>
): Promise<Gallery> {
  const { data, error } = await supabase
    .from('galleries')
    .insert({
      owner_id: ownerId,
      ...gallery,
    })
    .select()
    .single();

  if (error) throw error;
  return data as Gallery;
}

export async function getGallery(galleryId: string): Promise<Gallery> {
  const { data, error } = await supabase
    .from('galleries')
    .select('*')
    .eq('id', galleryId)
    .single();

  if (error) throw error;
  return data as Gallery;
}

export async function getGalleriesByOwner(ownerId: string): Promise<Gallery[]> {
  const { data, error } = await supabase
    .from('galleries')
    .select('*')
    .eq('owner_id', ownerId);

  if (error) throw error;
  return data as Gallery[];
}

export async function updateGallery(
  galleryId: string,
  updates: Partial<Gallery>
): Promise<Gallery> {
  const { data, error } = await supabase
    .from('galleries')
    .update(updates)
    .eq('id', galleryId)
    .select()
    .single();

  if (error) throw error;
  return data as Gallery;
}

export async function deleteGallery(galleryId: string): Promise<void> {
  const { error } = await supabase
    .from('galleries')
    .delete()
    .eq('id', galleryId);

  if (error) throw error;
}

export async function getAllGalleries(): Promise<Gallery[]> {
  const { data, error } = await supabase
    .from('galleries')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Gallery[];
}