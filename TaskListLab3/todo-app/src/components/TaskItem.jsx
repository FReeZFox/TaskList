import React from 'react'
import { ListGroup, Form, Button } from 'react-bootstrap'

function TaskItem({ task, onDelete, onToggle }) {
    return (
        <ListGroup.Item className="d-flex justify-content-between align-items-center" style={{
            backgroundColor: '#fefae0',
            borderColor: '#faedcd',
            borderWidth: '1px',
        }}>
            <div className="d-flex align-items-center gap-3">
                <Form.Check
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    style={{
                        transform: 'scale(1.3)'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.3)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                <span
                    style={{
                        fontSize: '18px',
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? '#6c757d' : '#212529'
                    }}
                >
                    {task.text}
                </span>
            </div>
            <Button
                variant="outline-danger"
                size="sm"
                onClick={() => onDelete(task.id)}
                style={{
                    borderWidth: '2px',
                    fontWeight: 'bold'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.3)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
                ✕
            </Button>
        </ListGroup.Item>
    )
}

export default TaskItem