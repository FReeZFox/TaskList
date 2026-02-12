import React, { useState } from 'react'
import { Container, Card } from 'react-bootstrap'
import TaskList from './components/TaskList'
import AddTaskForm from './components/AddTaskForm'
import TaskCounter from './components/TaskCounter'

function App() {
    const [tasks, setTasks] = useState([
        { id: 1, text: 'Проснуться', completed: false },
        { id: 2, text: 'Сделать лабу по вебу', completed: false },
        { id: 3, text: 'Кушать', completed: false }
    ])

    const addTask = (text) => {
        if (text === '') {
            alert('Введите текст задачи')
            return
        }

        const newTask = {
            id: Date.now(),
            text: text,
            completed: false
        }

        const newTasks = [...tasks]
        newTasks.push(newTask)
        setTasks(newTasks)
    }

    const deleteTask = (id) => {
        const newTasks = []

        tasks.forEach((task) => {
            if (task.id !== id) {
                newTasks.push(task)
            }
        })

        setTasks(newTasks)
    }

    const toggleTask = (id) => {
        const newTasks = [];

        tasks.forEach((task) => {
            if (task.id === id) {
                task.completed = !task.completed
            }
            newTasks.push(task);
        })

        setTasks(newTasks)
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
                        <h1 className="text-center mb-4">
                            Список задач
                        </h1>

                        <TaskCounter tasks={tasks} />
                        <AddTaskForm onAdd={addTask} />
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