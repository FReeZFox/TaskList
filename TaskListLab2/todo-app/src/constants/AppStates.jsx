export const APP_STATES = {
    EMPTY_LIST: 'Пустой список',
    TYPING: 'Ввод новой задачи',
    TASK_ADDED: 'Задача добавляется',
    TASK_DELETED: 'Задача удаляется',
    LIST_FILLED: 'Список заполнен',
    TASK_COMPLETED: 'Задача выполнена',
    INPUT_ERROR: 'Ошибка ввода'
}

export const EVENTS = {
    NO_EVENTS: 'Нет событий',
    INPUT_TEXT: 'Ввод текста',

    ADD_TASK_REQUEST: 'Запрос на добавление задачи',
    ADD_TASK: 'Задача добавлена',
    CANCEL_ADD: 'Отмена добавления',

    DELETE_TASK_REQUEST: 'Запрос на удаление задачи',
    DELETE_TASK: 'Задача удалена',
    CANCEL_DELETE: 'Отмена удаления',

    TOGGLE_TASK: 'Отметка выполнения',
    EMPTY_INPUT_ERROR: 'Ошибка при пустом вводе'
}