import React from 'react'
import { ListGroup, Alert } from 'react-bootstrap'
import TaskItem from './TaskItem'

function TaskList({ tasks, onDelete, onToggle }) {
    if (tasks.length === 0) {
        return (
            <Alert variant="info" className="text-center mt-4" style={{
                backgroundColor: '#fefae0',
                borderWidth: '0px',
                color: 'black'
            }}>
                Задач пока нет. Добавьте новую задачу!
            </Alert>
        )
    }

    return (
        <div className="mt-4">
            <h4 className="mb-2">Мои задачи:</h4>
            <ListGroup>
                {tasks.map(task => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onDelete={onDelete}
                        onToggle={onToggle}
                    />
                ))}
            </ListGroup>
        </div>
    )
}

export default TaskList