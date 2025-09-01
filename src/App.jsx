import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Plus, StickyNote, CheckSquare, Calendar, Link, Settings, Trash2 } from 'lucide-react'
import './App.css'

// Utility function to generate unique IDs
const generateId = () => Math.random().toString(36).substr(2, 9)

// Sticky Note Component
const StickyNoteComponent = ({ note, onUpdate, onDelete, onDrag }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [content, setContent] = useState(note.content)

  const handleSave = () => {
    onUpdate(note.id, { ...note, content })
    setIsEditing(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSave()
    }
  }

  return (
    <div
      className={`sticky-note ${note.color}`}
      style={{
        position: 'absolute',
        left: note.x,
        top: note.y,
        cursor: 'move'
      }}
      onMouseDown={(e) => onDrag(e, note.id)}
    >
      <div className="sticky-note-header">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(note.id)}
          className="delete-btn"
        >
          <Trash2 size={12} />
        </Button>
      </div>
      {isEditing ? (
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={handleSave}
          onKeyPress={handleKeyPress}
          className="sticky-note-textarea"
          autoFocus
          placeholder="Type your note..."
        />
      ) : (
        <div
          className="sticky-note-content"
          onClick={() => setIsEditing(true)}
        >
          {content || 'Click to edit...'}
        </div>
      )}
    </div>
  )
}

// Task List Component
const TaskListComponent = ({ taskList, onUpdate, onDelete, onDrag }) => {
  const [tasks, setTasks] = useState(taskList.tasks || [])
  const [newTask, setNewTask] = useState('')

  const addTask = () => {
    if (newTask.trim()) {
      const updatedTasks = [...tasks, { id: generateId(), text: newTask, completed: false }]
      setTasks(updatedTasks)
      onUpdate(taskList.id, { ...taskList, tasks: updatedTasks })
      setNewTask('')
    }
  }

  const toggleTask = (taskId) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    )
    setTasks(updatedTasks)
    onUpdate(taskList.id, { ...taskList, tasks: updatedTasks })
  }

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId)
    setTasks(updatedTasks)
    onUpdate(taskList.id, { ...taskList, tasks: updatedTasks })
  }

  return (
    <div
      className="task-list-widget"
      style={{
        position: 'absolute',
        left: taskList.x,
        top: taskList.y,
        cursor: 'move'
      }}
      onMouseDown={(e) => onDrag(e, taskList.id)}
    >
      <div className="widget-header">
        <CheckSquare size={16} />
        <span>Tasks</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(taskList.id)}
          className="delete-btn"
        >
          <Trash2 size={12} />
        </Button>
      </div>
      <div className="task-list-content">
        {tasks.map(task => (
          <div key={task.id} className="task-item">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="task-checkbox"
            />
            <span className={task.completed ? 'task-completed' : 'task-text'}>
              {task.text}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => deleteTask(task.id)}
              className="task-delete"
            >
              <Trash2 size={10} />
            </Button>
          </div>
        ))}
        <div className="add-task">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            placeholder="Add new task..."
            className="add-task-input"
          />
          <Button onClick={addTask} size="sm">
            <Plus size={12} />
          </Button>
        </div>
      </div>
    </div>
  )
}

// Calendar Widget Component
const CalendarWidget = ({ calendar, onUpdate, onDelete, onDrag }) => {
  const [reminders, setReminders] = useState(calendar.reminders || [])
  const [newReminder, setNewReminder] = useState('')

  const addReminder = () => {
    if (newReminder.trim()) {
      const updatedReminders = [...reminders, { id: generateId(), text: newReminder, date: new Date().toLocaleDateString() }]
      setReminders(updatedReminders)
      onUpdate(calendar.id, { ...calendar, reminders: updatedReminders })
      setNewReminder('')
    }
  }

  const deleteReminder = (reminderId) => {
    const updatedReminders = reminders.filter(reminder => reminder.id !== reminderId)
    setReminders(updatedReminders)
    onUpdate(calendar.id, { ...calendar, reminders: updatedReminders })
  }

  return (
    <div
      className="calendar-widget"
      style={{
        position: 'absolute',
        left: calendar.x,
        top: calendar.y,
        cursor: 'move'
      }}
      onMouseDown={(e) => onDrag(e, calendar.id)}
    >
      <div className="widget-header">
        <Calendar size={16} />
        <span>Reminders</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(calendar.id)}
          className="delete-btn"
        >
          <Trash2 size={12} />
        </Button>
      </div>
      <div className="calendar-content">
        <div className="current-date">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
        {reminders.map(reminder => (
          <div key={reminder.id} className="reminder-item">
            <span className="reminder-text">{reminder.text}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => deleteReminder(reminder.id)}
              className="reminder-delete"
            >
              <Trash2 size={10} />
            </Button>
          </div>
        ))}
        <div className="add-reminder">
          <input
            type="text"
            value={newReminder}
            onChange={(e) => setNewReminder(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addReminder()}
            placeholder="Add reminder..."
            className="add-reminder-input"
          />
          <Button onClick={addReminder} size="sm">
            <Plus size={12} />
          </Button>
        </div>
      </div>
    </div>
  )
}

// Main App Component
function App() {
  const [widgets, setWidgets] = useState([])
  const [draggedWidget, setDraggedWidget] = useState(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedWidgets = localStorage.getItem('desk-organizer-widgets')
    if (savedWidgets) {
      setWidgets(JSON.parse(savedWidgets))
    }
  }, [])

  // Save data to localStorage whenever widgets change
  useEffect(() => {
    localStorage.setItem('desk-organizer-widgets', JSON.stringify(widgets))
  }, [widgets])

  const addWidget = (type) => {
    const newWidget = {
      id: generateId(),
      type,
      x: Math.random() * 300 + 50,
      y: Math.random() * 200 + 100,
    }

    if (type === 'sticky-note') {
      newWidget.content = ''
      newWidget.color = 'yellow'
    } else if (type === 'task-list') {
      newWidget.tasks = []
    } else if (type === 'calendar') {
      newWidget.reminders = []
    }

    setWidgets([...widgets, newWidget])
  }

  const updateWidget = (id, updatedWidget) => {
    setWidgets(widgets.map(widget => 
      widget.id === id ? updatedWidget : widget
    ))
  }

  const deleteWidget = (id) => {
    setWidgets(widgets.filter(widget => widget.id !== id))
  }

  const handleMouseDown = (e, widgetId) => {
    const widget = widgets.find(w => w.id === widgetId)
    const rect = e.currentTarget.getBoundingClientRect()
    setDraggedWidget(widgetId)
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
  }

  const handleMouseMove = (e) => {
    if (draggedWidget) {
      const newX = e.clientX - dragOffset.x
      const newY = e.clientY - dragOffset.y
      
      updateWidget(draggedWidget, {
        ...widgets.find(w => w.id === draggedWidget),
        x: Math.max(0, newX),
        y: Math.max(0, newY)
      })
    }
  }

  const handleMouseUp = () => {
    setDraggedWidget(null)
    setDragOffset({ x: 0, y: 0 })
  }

  return (
    <div 
      className="desk-canvas"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* Header Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <h1 className="app-title">Virtual Desk Organizer</h1>
        </div>
        <div className="toolbar-right">
          <Button
            onClick={() => addWidget('sticky-note')}
            variant="outline"
            size="sm"
            className="toolbar-btn"
          >
            <StickyNote size={16} />
            Note
          </Button>
          <Button
            onClick={() => addWidget('task-list')}
            variant="outline"
            size="sm"
            className="toolbar-btn"
          >
            <CheckSquare size={16} />
            Tasks
          </Button>
          <Button
            onClick={() => addWidget('calendar')}
            variant="outline"
            size="sm"
            className="toolbar-btn"
          >
            <Calendar size={16} />
            Calendar
          </Button>
        </div>
      </div>

      {/* Desk Surface */}
      <div className="desk-surface">
        {widgets.map(widget => {
          if (widget.type === 'sticky-note') {
            return (
              <StickyNoteComponent
                key={widget.id}
                note={widget}
                onUpdate={updateWidget}
                onDelete={deleteWidget}
                onDrag={handleMouseDown}
              />
            )
          } else if (widget.type === 'task-list') {
            return (
              <TaskListComponent
                key={widget.id}
                taskList={widget}
                onUpdate={updateWidget}
                onDelete={deleteWidget}
                onDrag={handleMouseDown}
              />
            )
          } else if (widget.type === 'calendar') {
            return (
              <CalendarWidget
                key={widget.id}
                calendar={widget}
                onUpdate={updateWidget}
                onDelete={deleteWidget}
                onDrag={handleMouseDown}
              />
            )
          }
          return null
        })}
      </div>

      {/* Welcome Message */}
      {widgets.length === 0 && (
        <div className="welcome-message">
          <h2>Welcome to your Virtual Desk!</h2>
          <p>Click the buttons above to add sticky notes, task lists, or calendar reminders to your desk.</p>
        </div>
      )}
    </div>
  )
}

export default App

