import { memo, useMemo } from 'react';

import type { YearData } from '../../types';
import { formatNumber } from '../../utils/format-utils';

import styles from './data-table.module.css';

type DataTableProps = {
  data: YearData[];
  year: number;
  columns: string[];
};

export const DataTable = memo(function DataTable({ data, year, columns }: DataTableProps) {
  const record = useMemo(() => {
    return data.find((item) => item.year === year);
  }, [data, year]);

  const rows = useMemo(() => {
    if (!record) {
      return [];
    }

    return columns.map((column) => {
      const label = column.replace(/_/g, ' ').toUpperCase();

      const value = formatNumber(record[column as keyof YearData] as number | undefined, {
        maximumFractionDigits: 2,
      });

      return {
        column,
        label,
        value,
      };
    });
  }, [columns, record]);

  if (!record) {
    return <div className={styles.noData}>No data available for year {year}</div>;
  }

  return (
    <table className={styles.table}>
      <tbody>
        {rows.map(({ column, label, value }) => (
          <tr key={column} className={styles.row}>
            <td className={styles.labelCell}>{label}</td>
            <td className={styles.valueCell}>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
});
