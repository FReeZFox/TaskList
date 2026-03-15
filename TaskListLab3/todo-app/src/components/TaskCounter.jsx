import React from 'react'
import { Badge, Stack } from 'react-bootstrap'

function TaskCounter({ tasks }) {
    const total = tasks.length
    const completed = tasks.filter(task => task.completed).length
    const active = total - completed

    return (
        <div className="p-3 rounded" style={{
            backgroundColor: '#fefae0'
        }}>
            <Stack direction="horizontal" gap={3} className="flex-wrap" >
                <span className="fw-bold">Статистика:</span>
                <Stack direction="horizontal" gap={2} className="flex-wrap">
                    <Badge bg="info" style={{
                        fontSize: '16px'
                    }}>
                        Всего: {total}
                    </Badge>
                    <Badge bg="warning" style={{
                        fontSize: '16px'
                    }}>
                        Активных: {active}
                    </Badge>
                    <Badge bg="success" style={{
                        fontSize: '16px'
                    }}>
                        Выполнено: {completed}
                    </Badge>
                </Stack>
            </Stack>
        </div>
    )
}

export default TaskCounter