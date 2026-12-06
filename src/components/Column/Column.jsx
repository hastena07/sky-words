import { Draggable } from '@hello-pangea/dnd';
import Card from '../Card/Card.jsx';
import { ColumnBlock, ColumnTitle, Cards, EmptyText } from './Column.styled.js';

export default function Column({ title, tasks, onCardClick }) {
  return (
    <ColumnBlock>
      <ColumnTitle><p>{title}</p></ColumnTitle>
      <Cards>
        {tasks.length === 0 ? (
          <EmptyText>Новых задач нет</EmptyText>
        ) : (
          tasks.map((task, index) => (
            <Draggable key={task._id} draggableId={task._id} index={index}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                  style={{
                    ...provided.draggableProps.style,
                    opacity: snapshot.isDragging ? 0.8 : 1,
                  }}
                >
                  <Card task={task} onClick={onCardClick} />
                </div>
              )}
            </Draggable>
          ))
        )}
      </Cards>
    </ColumnBlock>
  );
}