import React, { useState } from 'react'
import { Form, Button, InputGroup } from 'react-bootstrap'

function AddTaskForm({ onAdd, onInput }) {
    const [inputValue, setInputValue] = useState('')
    const [isHovered, setIsHovered] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        onAdd(inputValue)
        setInputValue('')
    }

    return (
        <Form onSubmit={handleSubmit} className="mt-3">
            <InputGroup>
                <Form.Control
                    type="text"
                    value={inputValue}
                    onChange={(e) => {
                        setInputValue(e.target.value)
                        onInput()
                    }}
                    placeholder="Введите новую задачу..."
                    size="lg"
                    style={{
                        backgroundColor: '#fefae0',
                        borderWidth: '0px'
                    }}
                />
                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    style={{
                        backgroundColor: isHovered ? '#b5835a' : '#d4a373',
                        borderWidth: '0px',
                    }}
                    className="fw-bold"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    Добавить
                </Button>
            </InputGroup>
        </Form>
    )
}

export default AddTaskForm