import { useState, useMemo, useEffect } from 'react';
import {
  CalendarWrap, CalendarTtl, CalendarNav, CalendarMonth, CalendarContent,
  DaysNames, DayName, Cells, Cell, Period,
} from './Calendar.styled.js';

const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

function buildMonth(year, month) {
  const first = new Date(year, month, 1);
  const startDay = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < startDay; i++) {
    const d = new Date(year, month, i - startDay + 1);
    cells.push({ day: d.getDate(), other: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, other: false });
  }
  const total = Math.ceil((startDay + daysInMonth) / 7) * 7;
  let tail = 1;
  while (cells.length < total) {
    cells.push({ day: tail++, other: true });
  }
  return cells;
}

const pad = (n) => String(n).padStart(2, '0');

// принимает { year, month, day } | ISO-строку | null
const normalizeSelected = (value) => {
  if (!value) return null;
  if (typeof value === 'string') {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return null;
    return { year: d.getFullYear(), month: d.getMonth(), day: d.getDate() };
  }
  if (typeof value === 'object') {
    const { year, month, day } = value;
    if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
      return null;
    }
    return { year, month, day };
  }
  return null;
};

export default function Calendar({ selected, onChange, readOnly = false }) {
  const today = useMemo(() => new Date(), []);
  const normalized = normalizeSelected(selected);

  const initialCursor = normalized
    ? { year: normalized.year, month: normalized.month }
    : { year: today.getFullYear(), month: today.getMonth() };

  const [cursor, setCursor] = useState(initialCursor);
  const [picked, setPicked] = useState(normalized);

  useEffect(() => {
    if (normalized) {
      setPicked(normalized);
      setCursor({ year: normalized.year, month: normalized.month });
    } else {
      setPicked(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const cells = useMemo(() => buildMonth(cursor.year, cursor.month), [cursor]);

  const isCurrentMonth =
    today.getFullYear() === cursor.year && today.getMonth() === cursor.month;
  const currentDay = isCurrentMonth ? today.getDate() : null;

  const shift = (delta) => {
    setCursor((prev) => {
      const m = prev.month + delta;
      return {
        year: prev.year + Math.floor(m / 12),
        month: ((m % 12) + 12) % 12,
      };
    });
  };

  const handlePick = (day) => {
    if (readOnly) return;
    const date = { year: cursor.year, month: cursor.month, day };
    setPicked(date);
    onChange?.(date);
  };

  const period = picked
    ? `${pad(picked.day)}.${pad(picked.month + 1)}.${String(picked.year).slice(-2)}`
    : null;

  const isActive = (c) =>
    !c.other &&
    picked &&
    picked.day === c.day &&
    picked.month === cursor.month &&
    picked.year === cursor.year;

  return (
    <CalendarWrap>
      <CalendarTtl>Даты</CalendarTtl>
      <CalendarNav>
        <CalendarMonth>{MONTHS[cursor.month]} {cursor.year}</CalendarMonth>
        <div className="nav__actions">
          <button type="button" onClick={() => shift(-1)} aria-label="Предыдущий месяц">‹</button>
          <button type="button" onClick={() => shift(1)} aria-label="Следующий месяц">›</button>
        </div>
      </CalendarNav>
      <CalendarContent>
        <DaysNames>
          {['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'].map((d) => (
            <DayName key={d}>{d}</DayName>
          ))}
        </DaysNames>
        <Cells>
          {cells.map((c, idx) => (
            <Cell
              key={c.other ? `o-${idx}` : c.day}
              $other={c.other}
              $active={isActive(c)}
              $current={!c.other && currentDay !== null && c.day === currentDay}
              onClick={() => handlePick(c.day)}
            >
              {c.day}
            </Cell>
          ))}
        </Cells>
      </CalendarContent>
      <Period>
        {period ? (
          <>Срок исполнения: <span>{period}</span></>
        ) : (
          <>Выберите срок исполнения <span /></>
        )}
      </Period>
    </CalendarWrap>
  );
}