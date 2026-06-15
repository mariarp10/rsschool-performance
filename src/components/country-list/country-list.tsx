import type { Country } from '../../types';
import { CountryCard } from '../country-card/country-card';
import { getPopulationForYear, createYearDataMap } from '../../utils/data-transformers';
import { memo, useMemo, useRef, useState, useCallback } from 'react';

import styles from './country-list.module.css';

type CountryListProps = {
  countries: Country[];
  searchQuery: string;
  selectedColumns: string[];
  selectedRegion: string;
  selectedYear: number;
  sortField: 'name' | 'population';
  sortOrder: 'asc' | 'desc';
};

export const CountryList  = memo(function CountryList({
  countries,
  searchQuery,
  selectedColumns,
  selectedRegion,
  selectedYear,
  sortField,
  sortOrder,
}: CountryListProps) {
    const filteredCountries = useMemo(() => {
      const filtered = countries.filter((country) => {
        const matchesSearch = country.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRegion =
          !selectedRegion || country.data.some((d) => d.region === selectedRegion);
        return matchesSearch && matchesRegion;
      });

      if (sortField === 'name') {
        return filtered.sort((a, b) => {
          return sortOrder === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
        });
      }

      return filtered
        .map((country) => {
          const yearDataMap = createYearDataMap(country.data);
          const population = getPopulationForYear(yearDataMap, selectedYear) || 0;

          return { country, population };
        })
        .sort((a, b) => {
          return sortOrder === 'asc' ? a.population - b.population : b.population - a.population;
        })
        .map((item) => item.country);
    }, [countries, searchQuery, selectedRegion, selectedYear, sortField, sortOrder]);

  const cardsListRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);

  const estimatedCardHeight = 248;
  const containerHeight = 500;
  const overscan = 5;

  const handleScroll = useCallback(() => {
    if (!cardsListRef.current) {
      return
    };

    setScrollTop(cardsListRef.current.scrollTop);
  }, []);

  const visibleRange = useMemo(() => {
    const startIndex = Math.max(0, Math.floor(scrollTop / estimatedCardHeight) - overscan);

    const visibleCount = Math.ceil(containerHeight / estimatedCardHeight) + overscan * 2;

    const endIndex = Math.min(filteredCountries.length, startIndex + visibleCount);

    return {
      startIndex,
      endIndex,
    };
  }, [scrollTop, filteredCountries.length]);

  const visibleCountries = useMemo(() => {
    return filteredCountries.slice(visibleRange.startIndex, visibleRange.endIndex);
  }, [filteredCountries, visibleRange]);


  return (
    <div ref={cardsListRef} className={styles.virtualList} onScroll={handleScroll}>
      <div style={{ height: visibleRange.startIndex * estimatedCardHeight }} />

      {visibleCountries.map((country) => (
        <CountryCard
          key={country.id}
          country={country}
          selectedYear={selectedYear}
          selectedColumns={selectedColumns}
        />
      ))}

      <div
        style={{
          height: (filteredCountries.length - visibleRange.endIndex) * estimatedCardHeight,
        }}
      />
    </div>
  );
})
