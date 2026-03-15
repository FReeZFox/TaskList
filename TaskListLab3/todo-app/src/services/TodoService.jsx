const API_URL = 'https://dummyjson.com/todos'

export const fetchTodos = async ({ limit = 50, skip = 0, completed, userId } = {}, onRequest) => {

    const query = new URLSearchParams()
    query.append('limit', limit)
    query.append('skip', skip)
    if (completed === 'true') query.append('completed', true)
    if (completed === 'false') query.append('completed', false)
    if (userId) query.append('userId', userId)

    const url = `${API_URL}?${query.toString()}`
    if (onRequest) onRequest({ method: 'GET', url, headers: { 'Content-Type': 'application/json' } })

    const response = await fetch(url)
    if (!response.ok) throw new Error('Ошибка загрузки')

    let todos = (await response.json()).todos.map(todo => ({
        id: todo.id,
        text: todo.todo,
        completed: todo.completed,
        userId: todo.userId
    }))

    if (completed === 'true') todos = todos.filter(t => t.completed)
    if (completed === 'false') todos = todos.filter(t => !t.completed)
    if (userId) todos = todos.filter(t => t.userId === Number(userId))

    return todos
}

export const createTodo = async (text, onRequest) => {

    const url = `${API_URL}/add`
    const body = { todo: text, completed: false, userId: 1 }

    if (onRequest) onRequest({ method: 'POST', url, headers: { 'Content-Type': 'application/json' } })

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    })

    if (!response.ok) throw new Error('Ошибка добавления')

    const data = await response.json()

    return { id: data.id, text: data.todo, completed: data.completed }
}

export const deleteTodo = async (id, onRequest) => {

    const url = `${API_URL}/${id}`

    if (onRequest) onRequest({ method: 'DELETE', url, headers: { 'Content-Type': 'application/json' } })

    const response = await fetch(url, { method: 'DELETE' })
    if (!response.ok) throw new Error('Ошибка удаления')

    return true
}