import styles from './year-selector.module.css';
import { useMemo } from 'react';

type YearSelectorProps = {
  year: number;
  years: number[];
  onChange: (year: number) => void;
};

export const YearSelector = ({
  year,
  years,
  onChange,
 }: YearSelectorProps) => {
  const yearOptions = useMemo(() => {
    return years.map((year) => (
      <option key={year} value={year}>
        {year}
      </option>
    ));
  }, [years]);

  return (
    <div className={styles.container}>
      <label htmlFor="year" className={styles.label}>
        Select year:
      </label>
      <select
        id="year"
        value={year}
        onChange={(e) => onChange(Number(e.target.value))}
        className={styles.select}
      >
        {yearOptions}
      </select>
    </div>
  );
};
