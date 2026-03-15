import React, { useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import { fetchTodos } from '../services/TodoService.jsx'
import { APP_STATES, EVENTS } from '../constants/AppStates'

function TodoQuerySettings({ setTasks, setAppState, setLastEvent, setLastRequest }) {

    const [limit, setLimit] = useState(50)
    const [skip, setSkip] = useState(0)
    const [completed, setCompleted] = useState('all')
    const [userId, setUserId] = useState('')

    const handleFetch = async () => {

        setLastEvent(EVENTS.FETCH_TASKS_REQUEST)
        setAppState(APP_STATES.LOADING)

        try {
            const todos = await fetchTodos(
                { limit, skip, completed, userId },
                req => setLastRequest(`${req.method} ${req.url}`)
            )
            setTasks(todos)
            setLastEvent(EVENTS.FETCH_TASKS_SUCCESS)
            setAppState(todos.length === 0 ? APP_STATES.EMPTY_LIST : APP_STATES.LIST_FILLED)
        } catch (error) {
            setLastEvent(EVENTS.FETCH_TASKS_ERROR)
            setAppState(APP_STATES.LOADING_ERROR)

        }
    }

    return (
        <Form className="mb-3 d-flex align-items-end flex-wrap gap-2">
            <Form.Group>
                <Form.Label className="me-1 mb-0">Limit</Form.Label>
                <Form.Control size="sm" type="number" value={limit} onChange={e => setLimit(e.target.value)} style={{ width: '70px' }} />
            </Form.Group>

            <Form.Group>
                <Form.Label className="me-1 mb-0">Skip</Form.Label>
                <Form.Control size="sm" type="number" value={skip} onChange={e => setSkip(e.target.value)} style={{ width: '70px' }} />
            </Form.Group>

            <Form.Group>
                <Form.Label className="me-1 mb-0">Completed</Form.Label>
                <Form.Select size="sm" value={completed} onChange={e => setCompleted(e.target.value)} style={{ width: '120px' }}>
                    <option value="all">All</option>
                    <option value="true">Completed</option>
                    <option value="false">Active</option>
                </Form.Select>
            </Form.Group>

            <Form.Group>
                <Form.Label className="me-1 mb-0">UserId</Form.Label>
                <Form.Control size="sm" type="number" value={userId} onChange={e => setUserId(e.target.value)} style={{ width: '70px' }} />
            </Form.Group>

            <Button size="sm" variant="primary" onClick={handleFetch}>Выполнить</Button>
        </Form>
    )
}

export default TodoQuerySettings