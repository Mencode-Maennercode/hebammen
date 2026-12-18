'use client';

import Image from 'next/image';
import { Users, Heart, MapPin, Phone, Mail } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { asset } from '@/lib/site';
import content from '@/data/content.json';
import { titelEbenen, type InhaltProps } from './ebenen';

// Gemeinsamer Inhalt fuer Pop-up (Startseite) UND Unterseite – nur hier aendern.
const team = content.team;

const ANLAUFSTELLEN = [
  { name: 'Hebammen-Ambulanz Bonn', url: 'https://www.hebammen-ambulanz-bonn.de', tel: '+4922818034143', anzeige: '0228 18034143' },
  { name: 'Hebammenzentrum Rhein-Sieg/Bonn e. V.', url: 'https://www.hebammenzentrum-rhein-sieg-bonn.de', tel: '+49228210195', anzeige: '0228 210195' },
];

// E-Mail-Adressen nur an sinnvollen Stellen umbrechen (vor @ und nach Punkt)
const umbruchMail = (mail: string) =>
  mail.split(/(?=@)|(?<=[._-])/).map((teil, i) => <span key={i}>{i > 0 && <wbr />}{teil}</span>);

// Phone number formatting function
const formatPhoneNumber = (phone: string): string => {
  if (!phone) return '';
  
  // Remove all non-digit characters except +
  const cleaned = phone.replace(/[^\d+]/g, '');
  
  // Check if it's a German number (starts with +49 or 0)
  if (cleaned.startsWith('+49')) {
    // Format: +49 228 5052205
    const areaCode = cleaned.slice(3, 6); // Extract area code (e.g., 228)
    const number = cleaned.slice(6); // Extract the rest
    
    // Format the number in groups of 3-4 digits
    const formattedNumber = number.replace(/(\d{3})(\d{4})/, '$1 $2');
    
    return `+49 ${areaCode} ${formattedNumber}`;
  } else if (cleaned.startsWith('0')) {
    // Remove leading 0 and add +49
    const areaCode = cleaned.slice(1, 4); // Extract area code (e.g., 228)
    const number = cleaned.slice(4); // Extract the rest
    
    // Format the number in groups of 3-4 digits
    const formattedNumber = number.replace(/(\d{3})(\d{4})/, '$1 $2');
    
    return `+49 ${areaCode} ${formattedNumber}`;
  }
  
  // If it doesn't match German patterns, return as is but with basic formatting
  return phone;
};

export default function Hebammenliste({ ebene }: InhaltProps) {
  const { t } = useI18n();
  const { Titel } = titelEbenen(ebene);

  return (
    <div className="">
      {team.length === 0 ? (
        <div className="text-center py-12">
          <Users size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">{t("Lade Hebammenliste...")}</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {team
            .filter(member => member.role && member.role.trim() !== '' && member.role !== 'Hebamme')
            .map((member, index) => (
              <article
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-4 sm:p-6 shadow-md hover:shadow-lg transition-all border border-gray-100"
              >
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  {/* Bild */}
                  {member.image && (
                    <div className="flex-shrink-0">
                      <div className="relative w-28 h-40 sm:w-32 sm:h-56 rounded-2xl overflow-hidden">
                        <Image
                          src={asset(member.image)}
                          alt={member.name}
                          fill
                          className="object-cover object-top"
                          sizes="128px"
                        />
                      </div>
                    </div>
                  )}

                  {/* Info */}
                  <div className="min-w-0 flex-1 space-y-3">
                    <div>
                      <Titel className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{member.name}</Titel>
                      <div className="flex flex-wrap gap-2">
                        {member.role.split(',').map((activity, i) => (
                          <span
                            key={i}
                            className="inline-flex max-w-full items-center gap-1 px-3 py-1 bg-brand/10 text-brand rounded-full text-sm font-medium"
                          >
                            <Heart size={14} />
                            {activity.trim()}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Einzugsgebiet */}
                    {member.area && (
                      <div className="flex items-start gap-2 text-gray-600">
                        <MapPin size={18} className="flex-shrink-0 mt-0.5 text-brand" />
                        <span className="text-sm">{member.area}</span>
                      </div>
                    )}

                    {/* Kontaktdaten */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      {member.phone && (
                        <a
                          href={`tel:${member.phone.replace(/[^0-9+]/g, '')}`}
                          className="inline-flex min-h-11 items-center gap-2 px-4 py-2 bg-brand text-white rounded-full text-sm font-medium hover:bg-brand-dark transition-all hover:scale-105"
                        >
                          <Phone size={16} />
                          <bdi dir="ltr">{formatPhoneNumber(member.phone)}</bdi>
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex max-w-full min-h-11 items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-all hover:scale-105 [overflow-wrap:anywhere]"
                        >
                          <Mail size={16} />
                          <span className="min-w-0">{umbruchMail(member.email)}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
        </div>
      )}

      {/* Hinweis wenn keine Hebammen mit Tätigkeiten */}
      {team.length > 0 && team.filter(m => m.role && m.role.trim() !== '' && m.role !== 'Hebamme').length === 0 && (
        <div className="text-center py-12">
          <Users size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">{t("Aktuell sind keine Hebammen mit spezifischen Tätigkeiten verfügbar.")}</p>
        </div>
      )}

      <section className="mt-8 rounded-2xl bg-brand-soft p-5 sm:p-6">
        <Titel className="text-xl font-bold text-gray-900">{t("Weitere Anlaufstellen")}</Titel>
        <p className="mt-2 text-gray-700">
          {t("Alle Hebammen ausgebucht? Diese Stellen in Bonn vermitteln Hebammenhilfe in der Schwangerschaft und im Wochenbett.")}
        </p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {ANLAUFSTELLEN.map((a) => (
            <li key={a.name} className="rounded-xl bg-white p-4">
              <a href={a.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
                {a.name}
              </a>
              <br />
              <a href={`tel:${a.tel}`} className="inline-flex min-h-11 items-center gap-2 text-sm text-gray-700 hover:text-brand">
                <Phone size={16} />
                <span dir="ltr">{a.anzeige}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
