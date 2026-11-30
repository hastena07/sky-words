import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Calendar from '../../components/Calendar/Calendar.jsx';
import Categories from '../../components/Categories/Categories.jsx';
import { useTasks } from '../../context/TaskContext.jsx';
import {
  NewCardWrapper, NewCardBlock, NewCardTitle, NewCardClose,
  NewCardRow, NewCardForm, NewCardBlockField, NewCardLabel,
  NewCardInput, NewCardArea, NewCardCalendar, NewCardCreateBtn,
  NewCardError,
} from './NewCardPage.styled.js';

const toIso = (date) => {
  if (!date || typeof date !== 'object') return null;
  const { year, month, day } = date;
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return null;
  }
  const d = new Date(year, month, day, 12, 0, 0);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};

export default function NewCardPage() {
  const navigate = useNavigate();
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [topic, setTopic] = useState('Web Design');
  const [date, setDate] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const close = () => navigate('/');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !date) {
      setError('Заполните название, описание и выберите дату');
      return;
    }
    const iso = toIso(date);
    if (!iso) {
      setError('Выберите корректную дату');
      return;
    }

    setError('');
    setLoading(true);
    try {
      await addTask({
        title: title.trim(),
        description: description.trim(),
        topic,
        status: 'Без статуса',
        date: iso,
      });
      close();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <NewCardWrapper onClick={close}>
      <NewCardBlock onClick={(e) => e.stopPropagation()}>
        <NewCardTitle>Создание задачи</NewCardTitle>
        <NewCardClose type="button" onClick={close}>✖</NewCardClose>
        {error && <NewCardError>{error}</NewCardError>}
        <NewCardRow>
          <NewCardForm onSubmit={handleSubmit}>
            <NewCardBlockField>
              <NewCardLabel htmlFor="formTitle">Название задачи</NewCardLabel>
              <NewCardInput
                id="formTitle"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Введите название задачи..."
                maxLength={120}
                autoFocus
              />
            </NewCardBlockField>
            <NewCardBlockField>
              <NewCardLabel htmlFor="textArea">Описание задачи</NewCardLabel>
              <NewCardArea
                id="textArea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Введите описание задачи..."
                maxLength={2000}
              />
            </NewCardBlockField>
            <NewCardCreateBtn type="submit" disabled={loading}>
              {loading ? 'Создание...' : 'Создать задачу'}
            </NewCardCreateBtn>
          </NewCardForm>
          <NewCardCalendar>
            <Calendar selected={date} onChange={setDate} />
          </NewCardCalendar>
        </NewCardRow>
        <Categories selected={topic} onSelect={setTopic} />
      </NewCardBlock>
    </NewCardWrapper>
  );
}