import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Task } from '../types/weather';

interface TaskListProps {
  tasks: Task[];
  onTaskClick: (taskId: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onTaskClick }) => {
  const tasksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tasksRef.current) {
      const taskElements = tasksRef.current.children;
      
      gsap.fromTo(
        taskElements,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.6,
          ease: "back.out(1.7)"
        }
      );
    }
  }, [tasks]);

  const handleTaskClick = (taskId: number) => {
    const taskElement = tasksRef.current?.children[tasks.findIndex(t => t.id === taskId)];
    if (taskElement) {
      gsap.to(taskElement, {
        scale: 1.02,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.out"
      });
    }
    onTaskClick(taskId);
  };

  return (
    <div className="flex-1 my-8 relative z-10">
      <div ref={tasksRef} className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => handleTaskClick(task.id)}
            className={`
              flex items-center p-4 rounded-2xl cursor-pointer transition-all duration-300
              bg-white/10 backdrop-blur-md border border-white/20
              hover:bg-white/15 hover:scale-[1.02] hover:shadow-lg
              ${task.isActive ? 'bg-white/20 border-white/40 shadow-lg' : ''}
            `}
          >
            <div className="bg-black/30 text-white px-3 py-2 rounded-lg font-medium text-sm min-w-[60px] text-center">
              {task.time}
            </div>
            <div className="ml-4 text-white font-normal">
              {task.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
