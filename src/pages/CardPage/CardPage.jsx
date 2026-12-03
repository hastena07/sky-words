// src/pages/CardPage/CardPage.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Calendar from '../../components/Calendar/Calendar.jsx';
import { statuses } from '../../data.js';
import { getTask } from '../../services/tasks.js';
import { useTasks } from '../../context/TaskContext.jsx';
import {
  getCardPriority,
  setTaskPriority,
  PRIORITIES,
} from '../../utils/cardMeta.js';
import {
  CardPageWrapper,
  CardPageBlock,
  CardPageContent,
  CardPageTop,
  CardPageTitle,
  CardPageTopic,
  StatusBlock,
  StatusThemes,
  StatusItem,
  CardPageRow,
  CardPageForm,
  CardPageLabel,
  CardPageArea,
  CardPageBtns,
  BtnGroup,
  Btn,
  CardError,
  CardPageInput,
} from './CardPage.styled.js';

const topicKey = {
  'Web Design': 'orange',
  Research: 'green',
  Copywriting: 'purple',
};

const fromIso = (value) => {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return { year: d.getFullYear(), month: d.getMonth(), day: d.getDate() };
};

const toIso = (date) => {
  if (!date || typeof date !== 'object') return null;
  const { year, month, day } = date;
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return null;
  }
  const d = new Date(year, month, day, 12, 0, 0);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};

export default function CardPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateTaskById, deleteTaskById } = useTasks();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState({});

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    getTask(id)
      .then((t) => {
        if (cancelled) return;
        if (!t) {
          setError('Задача не найдена');
          return;
        }
        setTask(t);
        setDraft({
          title: t.title,
          description: t.description || '',
          status: t.status,
          date: fromIso(t.date),
          priorityId: getCardPriority(t._id).id,
        });
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, [id]);

  const close = () => navigate('/');

  const isFormValid =
  draft.title?.trim().length > 0 &&
  draft.description?.trim().length > 0 &&
  draft.date !== null;

  const handleSave = async () => {
  if (!draft.title?.trim()) {
    setError('Название задачи не может быть пустым');
    return;
  }
  if (!draft.description?.trim()) {
    setError('Описание задачи не может быть пустым');
    return;
  }
  const iso = toIso(draft.date);
  if (!iso) {
    setError('Выберите корректную дату');
    return;
  }

    try {
      await updateTaskById(id, {
        title: draft.title.trim(),
        description: (draft.description || '').trim(),
        status: draft.status,
        topic: task.topic,
        date: iso,
      });

      
      setTaskPriority(id, draft.priorityId);

      close();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTaskById(id);
      close();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <CardPageWrapper onClick={close}>
        <CardPageBlock onClick={(e) => e.stopPropagation()}>
          <CardPageContent>Загрузка...</CardPageContent>
        </CardPageBlock>
      </CardPageWrapper>
    );
  }

  if (error || !task) {
    return (
      <CardPageWrapper onClick={close}>
        <CardPageBlock onClick={(e) => e.stopPropagation()}>
          <CardPageContent>
            <CardError>{error || 'Задача не найдена'}</CardError>
            <Btn type="button" onClick={close}>Закрыть</Btn>
          </CardPageContent>
        </CardPageBlock>
      </CardPageWrapper>
    );
  }

  return (
    <CardPageWrapper onClick={close}>
      <CardPageBlock onClick={(e) => e.stopPropagation()}>
        <CardPageContent>
          <CardPageTop>
            {isEditing ? (
              <CardPageInput
                value={draft.title}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, title: e.target.value }))
                }
                placeholder="Название задачи"
                maxLength={120}
              />
            ) : (
              <CardPageTitle>{draft.title}</CardPageTitle>
            )}
            <CardPageTopic $type={topicKey[task.topic]}>
              {task.topic}
            </CardPageTopic>
          </CardPageTop>

          <StatusBlock>
            <p>Статус</p>
            <StatusThemes>
              {isEditing ? (
                statuses.map((s) => (
                  <StatusItem
                    key={s}
                    $active={draft.status === s}
                    $clickable
                    onClick={() => setDraft((p) => ({ ...p, status: s }))}
                  >
                    {s}
                  </StatusItem>
                ))
              ) : (
                <StatusItem $active>{draft.status}</StatusItem>
              )}
            </StatusThemes>
          </StatusBlock>

          <StatusBlock>
            <p>Приоритет</p>
            <StatusThemes>
              {isEditing ? (
                PRIORITIES.map((p) => (
                  <StatusItem
                    key={p.id}
                    $active={draft.priorityId === p.id}
                    $color={p.color}
                    $clickable
                    onClick={() =>
                      setDraft((prev) => ({ ...prev, priorityId: p.id }))
                    }
                  >
                    {p.label}
                  </StatusItem>
                ))
              ) : (
                <StatusItem
                  $active
                  $color={getCardPriority(id).color}
                >
                  {getCardPriority(id).label}
                </StatusItem>
              )}
            </StatusThemes>
          </StatusBlock>

          <CardPageRow>
            <CardPageForm>
              <CardPageLabel htmlFor="cardDescription">
                Описание задачи
              </CardPageLabel>
              <CardPageArea
                id="cardDescription"
                placeholder="Введите описание задачи..."
                readOnly={!isEditing}
                value={draft.description}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, description: e.target.value }))
                }
              />
            </CardPageForm>
            <div>
              <Calendar
                selected={draft.date}
                onChange={(d) => setDraft((p) => ({ ...p, date: d }))}
                readOnly={!isEditing}
              />
            </div>
          </CardPageRow>

          {error && <CardError style={{ marginTop: 10 }}>{error}</CardError>}

          {!isEditing ? (
            <CardPageBtns>
              <BtnGroup>
                <Btn $border type="button" onClick={() => setIsEditing(true)}>
                  Редактировать задачу
                </Btn>
                <Btn $border type="button" onClick={handleDelete}>
                  Удалить задачу
                </Btn>
              </BtnGroup>
              <Btn type="button" onClick={close}>
                Закрыть
              </Btn>
            </CardPageBtns>
          ) : (
            <CardPageBtns>
              <BtnGroup>
                <Btn type="button" onClick={handleSave} disabled={!isFormValid}>
                  Сохранить
                </Btn>
                <Btn
                  $border
                  type="button"
                  onClick={() => setIsEditing(false)}
                >
                  Отменить
                </Btn>
                <Btn $border type="button" onClick={handleDelete}>
                  Удалить задачу
                </Btn>
              </BtnGroup>
              <Btn type="button" onClick={close}>
                Закрыть
              </Btn>
            </CardPageBtns>
          )}
        </CardPageContent>
      </CardPageBlock>
    </CardPageWrapper>
  );
}