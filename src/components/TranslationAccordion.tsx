'use client';

import { useState } from 'react';
import { Disclosure, Transition } from '@headlessui/react';
import { ChevronUpIcon } from '@heroicons/react/20/solid';
import { motion } from 'framer-motion';

interface Translation {
  language: string;
  text: string;
}

interface TranslationAccordionProps {
  defaultLanguage: string;
  translations: Translation[];
  onTranslate?: (language: string) => void;
  isEditable?: boolean;
  onEdit?: (language: string, text: string) => void;
}

export function TranslationAccordion({
  defaultLanguage,
  translations,
  onTranslate,
  isEditable = false,
  onEdit,
}: TranslationAccordionProps) {
  // expandedLanguage state for potential future use
  useState<string | null>(defaultLanguage);

  const sortedTranslations = [
    ...translations.filter(t => t.language === defaultLanguage),
    ...translations.filter(t => t.language !== defaultLanguage),
  ];

  return (
    <div className="w-full space-y-2">
      {sortedTranslations.map((translation, index) => (
        <Disclosure key={translation.language} defaultOpen={index === 0}>
          {({ open }) => (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Disclosure.Button className="flex w-full items-center justify-between rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 text-left font-medium text-gray-900 hover:bg-gray-100 transition-colors">
                <span className="flex items-center gap-2">
                  <span className="inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                    {translation.language.toUpperCase()}
                  </span>
                  {translation.language === defaultLanguage && (
                    <span className="text-xs text-gray-600">(Standard)</span>
                  )}
                </span>
                <motion.div
                  animate={{ rotate: open ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronUpIcon className="h-5 w-5 text-gray-600" />
                </motion.div>
              </Disclosure.Button>
              <Transition
                enter="transition duration-200 ease-out"
                enterFrom="opacity-0 -translate-y-2"
                enterTo="opacity-100 translate-y-0"
                leave="transition duration-150 ease-out"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 -translate-y-2"
              >
                <Disclosure.Panel className="px-4 py-3 text-gray-700 bg-gray-50 border-l-4 border-blue-600">
                  {isEditable ? (
                    <textarea
                      value={translation.text}
                      onChange={(e) => onEdit?.(translation.language, e.target.value)}
                      className="w-full rounded border border-gray-300 p-2 text-sm font-light focus:border-blue-500 focus:outline-none"
                      rows={3}
                    />
                  ) : (
                    <p className="text-sm font-light leading-relaxed">{translation.text}</p>
                  )}
                  {translation.language !== defaultLanguage && onTranslate && (
                    <button
                      onClick={() => onTranslate(translation.language)}
                      className="mt-2 text-xs font-medium text-blue-600 hover:text-blue-700 underline"
                    >
                      Retranslate
                    </button>
                  )}
                </Disclosure.Panel>
              </Transition>
            </motion.div>
          )}
        </Disclosure>
      ))}
    </div>
  );
}
