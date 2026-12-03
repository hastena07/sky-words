// src/components/Main/Main.jsx
import { useMemo } from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import Column from '../Column/Column.jsx';
import { statuses } from '../../data.js';
import { MainBlock, MainContent, PriorityLegend } from './Main.styled.js';
import { Container } from '../../App.styled.js';
import { SkeletonCard, SkeletonTitle } from '../Skeleton/Skeleton.styled.js';
import { useTasks } from '../../context/TaskContext.jsx';
import { PRIORITY_LIST } from '../../utils/cardMeta.js';

export default function Main({ onCardClick }) {
  const { tasks, isLoading, moveTask } = useTasks();
    const grouped = useMemo(() => {
    const map = Object.fromEntries(statuses.map((s) => [s, []]));
    const list = Array.isArray(tasks) ? tasks : [];
    list.forEach((t) => {
      const key = map[t.status] ? t.status : 'Без статуса';
      map[key].push(t);
    });
    return map;
  }, [tasks]);

  
  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
        
    if (!destination) return;
        
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) return;
        
    moveTask(draggableId, destination.droppableId);
  };

  return (
    <MainBlock>
      <Container>
        {}
        {!isLoading && (
          <PriorityLegend>
            {PRIORITY_LIST.map((p) => (
              <span key={p.id}>
                <i style={{ background: p.color }} />
                {p.label}
              </span>
            ))}
          </PriorityLegend>
        )}

        {isLoading ? (
          
          <MainContent>
            {statuses.map((status) => (
              <div key={status} style={{ width: '20%' }}>
                <SkeletonTitle />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ))}
          </MainContent>
        ) : (
          
          <DragDropContext onDragEnd={onDragEnd}>
            <MainContent>
              {statuses.map((status) => (
                <Droppable droppableId={status} key={status}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      style={{ width: '20%', display: 'flex', flexDirection: 'column' }}
                    >
                      <Column
                        title={status}
                        tasks={grouped[status] || []}
                        onCardClick={onCardClick}
                      />
                      {}
                      <div style={{ display: 'none' }}>{provided.placeholder}</div>
                    </div>
                  )}
                </Droppable>
              ))}
            </MainContent>
          </DragDropContext>
        )}
      </Container>
    </MainBlock>
  );
}