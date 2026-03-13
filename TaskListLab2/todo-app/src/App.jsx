import React, { useState } from 'react'
import { Container, Card, Button } from 'react-bootstrap'
import TaskList from './components/TaskList'
import AddTaskForm from './components/AddTaskForm'
import TaskCounter from './components/TaskCounter'
import { APP_STATES, EVENTS } from './constants/AppStates'

function App() {

    const [tasks, setTasks] = useState([
        { id: 1, text: 'Проснуться', completed: false },
        { id: 2, text: 'Сделать лабу по вебу', completed: false },
        { id: 3, text: 'Кушать', completed: false }
    ])

    const [appState, setAppState] = useState(APP_STATES.LIST_FILLED)
    const [lastEvent, setLastEvent] = useState(EVENTS.NO_EVENTS)

    const [pendingTask, setPendingTask] = useState(null)
    const [pendingDeleteId, setPendingDeleteId] = useState(null)

    const addTask = (text) => {
        setLastEvent(EVENTS.ADD_TASK_REQUEST)

        if (text === '') {
            setLastEvent(EVENTS.EMPTY_INPUT_ERROR)
            setAppState(APP_STATES.INPUT_ERROR)
            return
        }

        const newTask = {
            id: Date.now(),
            text: text,
            completed: false
        }

        setPendingTask(newTask)
        setAppState(APP_STATES.TASK_ADDED)
    }

    const confirmAddTask = () => {
        const newTasks = [...tasks, pendingTask]
        setTasks(newTasks)
        setPendingTask(null)
        setLastEvent(EVENTS.ADD_TASK)
        setAppState(APP_STATES.LIST_FILLED)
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

    const confirmDeleteTask = () => {
        const newTasks = tasks.filter(task => task.id !== pendingDeleteId)
        setTasks(newTasks)
        setPendingDeleteId(null)
        setLastEvent(EVENTS.DELETE_TASK)
        setAppState(newTasks.length === 0 ? APP_STATES.EMPTY_LIST : APP_STATES.LIST_FILLED)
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

    return (
        <div style={{
            backgroundColor: '#ccd5ae',
            minHeight: '100vh',
            padding: '20px'
        }}>
            <Container className="py-5">
                <Card className="shadow-sm" style={{
                    backgroundColor: '#e9edc9',
                    borderWidth: '0px'
                }}>
                    <Card.Body>

                        <h1 className="text-center mb-2">Список задач</h1>

                        <div className="text-center mb-1">
                            <b>Состояние приложения:</b> {appState}
                        </div>
                        <div className="text-center mb-3">
                            <b>Последнее событие:</b> {lastEvent}
                        </div>

                        <TaskCounter tasks={tasks} />

                        <AddTaskForm
                            onAdd={addTask}
                            onInput={handleInput}
                        />
                        {appState === APP_STATES.TASK_ADDED && (
                            <div className="text-center mt-3">
                                <p>Добавить задачу "{pendingTask?.text}" ?</p>
                                <Button
                                    variant="success"
                                    className="me-2"
                                    onClick={confirmAddTask}
                                >
                                    Да
                                </Button>
                                <Button
                                    variant="secondary"
                                    onClick={cancelAddTask}
                                >
                                    Нет
                                </Button>
                            </div>
                        )}
                        {appState === APP_STATES.TASK_DELETED && (
                            <div className="text-center mt-3">
                                <p>Удалить эту задачу?</p>
                                <Button
                                    variant="danger"
                                    className="me-2"
                                    onClick={confirmDeleteTask}
                                >
                                    Да
                                </Button>
                                <Button
                                    variant="secondary"
                                    onClick={cancelDeleteTask}
                                >
                                    Нет
                                </Button>
                            </div>
                        )}

                        <TaskList
                            tasks={tasks}
                            onDelete={deleteTask}
                            onToggle={toggleTask}
                        />

                    </Card.Body>
                </Card>
            </Container>
        </div>
    )
}

export default App