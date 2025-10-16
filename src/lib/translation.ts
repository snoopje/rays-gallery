import { supabase } from './supabase';

const LANGUAGE_MAP: Record<string, string> = {
  de: 'German',
  en: 'English',
  nl: 'Dutch',
  sv: 'Swedish',
};

export async function translateText(
  text: string,
  sourceLanguage: string,
  targetLanguage: string
): Promise<string> {
  try {
    // Call your AI translation API (e.g., Claude, DeepL, or similar)
    // This is a placeholder - implement with your chosen service
    const response = await fetch('/api/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        source: LANGUAGE_MAP[sourceLanguage],
        target: LANGUAGE_MAP[targetLanguage],
      }),
    });

    if (!response.ok) {
      throw new Error('Translation failed');
    }

    const data = await response.json();
    return data.translatedText;
  } catch (error) {
    console.error('Translation error:', error);
    throw error;
  }
}

export async function saveTranslation(
  entityType: string,
  entityId: string,
  language: string,
  fieldName: string,
  translatedText: string
) {
  const { error } = await supabase
    .from('translations')
    .upsert({
      entity_type: entityType,
      entity_id: entityId,
      language,
      field_name: fieldName,
      translated_text: translatedText,
    }, {
      onConflict: 'entity_type,entity_id,language,field_name',
    });

  if (error) throw error;
}

export async function getTranslations(
  entityType: string,
  entityId: string
) {
  const { data, error } = await supabase
    .from('translations')
    .select('*')
    .eq('entity_type', entityType)
    .eq('entity_id', entityId);

  if (error) throw error;
  return data;
}