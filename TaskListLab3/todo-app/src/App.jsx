import React, { useState, useEffect } from 'react'
import { Container, Card, Button } from 'react-bootstrap'
import TaskList from './components/TaskList'
import AddTaskForm from './components/AddTaskForm'
import TaskCounter from './components/TaskCounter'
import TodoQuerySettings from './components/TodoQuerySettings'
import { APP_STATES, EVENTS } from './constants/AppStates'
import { fetchTodos, createTodo, deleteTodo } from './services/TodoService.jsx'

function App() {

    const [tasks, setTasks] = useState([])
    const [appState, setAppState] = useState(APP_STATES.LOADING)
    const [lastEvent, setLastEvent] = useState(EVENTS.NO_EVENTS)
    const [lastRequest, setLastRequest] = useState('')
    const [pendingTask, setPendingTask] = useState(null)
    const [pendingDeleteId, setPendingDeleteId] = useState(null)
    const [filter, setFilter] = useState('all')

    const loadTasks = async () => {
        setLastEvent(EVENTS.FETCH_TASKS_REQUEST)
        setAppState(APP_STATES.LOADING)

        try {
            const serverTasks = await fetchTodos({}, req => setLastRequest(`${req.method} ${req.url}`))
            setTasks(serverTasks)
            setLastEvent(EVENTS.FETCH_TASKS_SUCCESS)
            setAppState(serverTasks.length === 0 ? APP_STATES.EMPTY_LIST : APP_STATES.LIST_FILLED)
        } catch (error) {
            setLastEvent(EVENTS.FETCH_TASKS_ERROR)
            setAppState(APP_STATES.LOADING_ERROR)
        }
    }

    useEffect(() => {
        loadTasks()
    }, [])

    const addTask = (text) => {
        setLastEvent(EVENTS.ADD_TASK_REQUEST)

        if (text === '') {
            setLastEvent(EVENTS.EMPTY_INPUT_ERROR)
            setAppState(APP_STATES.INPUT_ERROR)
            return
        }

        const newTask = { id: Date.now(), text, completed: false }
        setPendingTask(newTask)
        setAppState(APP_STATES.TASK_ADDED)
    }

    const confirmAddTask = async () => {
        try {
            const createdTask = await createTodo(pendingTask.text, req => setLastRequest(`${req.method} ${req.url}`))
            const newTasks = [...tasks, createdTask]
            setTasks(newTasks)
            setPendingTask(null)
            setLastEvent(EVENTS.ADD_TASK)
            setAppState(APP_STATES.LIST_FILLED)

        } catch (error) {
            setLastEvent(EVENTS.FETCH_TASKS_ERROR)
            setAppState(APP_STATES.LOADING_ERROR)
        }
    }

    const cancelAddTask = () => {
        setPendingTask(null)
        setLastEvent(EVENTS.CANCEL_ADD)
        setAppState(tasks.length === 0 ? APP_STATES.EMPTY_LIST : APP_STATES.LIST_FILLED)
    }

    const deleteTask = (id) => {
        setPendingDeleteId(id)
        setLastEvent(EVENTS.DELETE_TASK_REQUEST)
        setAppState(APP_STATES.TASK_DELETED)
    }

    const confirmDeleteTask = async () => {
        try {
            await deleteTodo(pendingDeleteId, req => setLastRequest(`${req.method} ${req.url}`))
            const newTasks = tasks.filter(task => task.id !== pendingDeleteId)
            setTasks(newTasks)
            setPendingDeleteId(null)
            setLastEvent(EVENTS.DELETE_TASK)
            setAppState(newTasks.length === 0 ? APP_STATES.EMPTY_LIST : APP_STATES.LIST_FILLED)

        } catch (error) {
            setLastEvent(EVENTS.FETCH_TASKS_ERROR)
            setAppState(APP_STATES.LOADING_ERROR)
        }
    }

    const cancelDeleteTask = () => {
        setPendingDeleteId(null)
        setLastEvent(EVENTS.CANCEL_DELETE)
        setAppState(tasks.length === 0 ? APP_STATES.EMPTY_LIST : APP_STATES.LIST_FILLED)
    }

    const toggleTask = (id) => {
        const newTasks = tasks.map(task => {
            if (task.id === id) {
                setLastEvent(EVENTS.TOGGLE_TASK)
                setAppState(APP_STATES.TASK_COMPLETED)
                return { ...task, completed: !task.completed }
            }
            return task
        })
        setTasks(newTasks)
    }

    const handleInput = () => {
        setLastEvent(EVENTS.INPUT_TEXT)
        setAppState(APP_STATES.TYPING)
    }

    const filteredTasks = tasks.filter(task => {
        if (filter === 'active') return !task.completed
        if (filter === 'completed') return task.completed
        return true
    })

    return (
        <div style={{ backgroundColor: '#ccd5ae', minHeight: '100vh', padding: '20px' }}>
            <Container className="py-5">
                <Card className="shadow-sm" style={{ backgroundColor: '#e9edc9', borderWidth: '0px' }}>
                    <Card.Body>
                        <h1 className="text-center mb-2">Список задач</h1>

                        <div className="text-center mb-3">
                            <b>Состояние приложения:</b> {appState} <br />
                            <b>Последнее событие:</b> {lastEvent} <br />
                            <b>Последний запрос:</b> {lastRequest || '-'}
                        </div>

                        {appState === APP_STATES.LOADING && <p className="text-center mt-3">Загрузка задач с сервера...</p>}
                        {appState === APP_STATES.LOADING_ERROR && <p className="text-center text-danger mt-3">Ошибка загрузки задач</p>}

                        <TodoQuerySettings
                            setTasks={setTasks}
                            setAppState={setAppState}
                            setLastEvent={setLastEvent}
                            setLastRequest={setLastRequest}
                        />

                        <TaskCounter tasks={tasks} />

                        <AddTaskForm onAdd={addTask} onInput={handleInput} />

                        {appState === APP_STATES.TASK_ADDED && (
                            <div className="text-center mt-3">
                                <p>Добавить задачу "{pendingTask?.text}" ?</p>
                                <Button variant="success" className="me-2" onClick={confirmAddTask}>Да</Button>
                                <Button variant="secondary" onClick={cancelAddTask}>Нет</Button>
                            </div>
                        )}
                        {appState === APP_STATES.TASK_DELETED && (
                            <div className="text-center mt-3">
                                <p>Удалить эту задачу?</p>
                                <Button variant="danger" className="me-2" onClick={confirmDeleteTask}>Да</Button>
                                <Button variant="secondary" onClick={cancelDeleteTask}>Нет</Button>
                            </div>
                        )}

                        <TaskList tasks={filteredTasks} onDelete={deleteTask} onToggle={toggleTask} />
                    </Card.Body>
                </Card>
            </Container>
        </div>
    )
}

export default App