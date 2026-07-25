import React, { useState } from 'react';
import { Task } from '../types';
import {
  Brain,
  Disc,
  Sparkles,
  FileText,
  PlayCircle,
  BookOpen,
  Instagram,
  Send,
  CheckCircle2,
  Clock,
  ArrowRight,
  ExternalLink,
  Loader2,
} from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onLaunchTask: (task: Task) => void;
  isCompleted: boolean;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onLaunchTask,
  isCompleted,
}) => {
  const [isVerifyingSocial, setIsVerifyingSocial] = useState(false);

  // Render appropriate Icon
  const getIcon = () => {
    switch (task.category) {
      case 'spin':
        return <Disc className="w-5 h-5 text-indigo-600 animate-spin" style={{ animationDuration: '8s' }} />;
      case 'scratch':
        return <Sparkles className="w-5 h-5 text-indigo-600" />;
      case 'quiz':
        return <Brain className="w-5 h-5 text-indigo-600" />;
      case 'survey':
        return <FileText className="w-5 h-5 text-indigo-600" />;
      case 'video':
        return <PlayCircle className="w-5 h-5 text-indigo-600" />;
      case 'read':
        return <BookOpen className="w-5 h-5 text-indigo-600" />;
      case 'social':
        return task.iconName === 'Instagram' ? (
          <Instagram className="w-5 h-5 text-indigo-600" />
        ) : (
          <Send className="w-5 h-5 text-indigo-600" />
        );
      default:
        return <Sparkles className="w-5 h-5 text-indigo-600" />;
    }
  };

  const handleActionClick = () => {
    if (isCompleted) return;

    if (task.category === 'social' && task.externalUrl) {
      window.open(task.externalUrl, '_blank');
      setIsVerifyingSocial(true);
      setTimeout(() => {
        setIsVerifyingSocial(false);
        onLaunchTask(task);
      }, 4000);
      return;
    }

    onLaunchTask(task);
  };

  return (
    <div
      className={`group bg-white border p-5 flex flex-col justify-between rounded-sm shadow-xs transition-colors ${
        isCompleted
          ? 'border-slate-200 bg-slate-50/80 opacity-75'
          : 'border-slate-200 hover:border-indigo-500'
      }`}
    >
      {/* Top Metadata Bar */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded flex items-center justify-center p-2 border ${
                isCompleted
                  ? 'bg-slate-100 border-slate-200 text-slate-400'
                  : 'bg-indigo-50 border-indigo-100'
              }`}
            >
              {getIcon()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest rounded-xs ${
                    task.difficulty === 'Hot'
                      ? 'bg-rose-100 text-rose-700'
                      : task.difficulty === 'Medium'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-indigo-100 text-indigo-800'
                  }`}
                >
                  {task.difficulty || 'Easy'}
                </span>
                {task.timeEstimate && (
                  <span className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                    <Clock className="w-3 h-3" />
                    {task.timeEstimate}
                  </span>
                )}
              </div>
              <h3 className="text-sm font-bold text-slate-900 mt-1">
                {task.title}
              </h3>
            </div>
          </div>

          {/* Points Tag */}
          <div className="text-right flex-none">
            <span className="text-sm font-mono font-bold text-indigo-600 block">
              +{task.points} PTS
            </span>
            <span className="text-[10px] text-slate-400 font-mono">≈ ₹{(task.points / 100).toFixed(2)}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
          {task.description}
        </p>
      </div>

      {/* Bottom CTA Button */}
      <div className="pt-3 border-t border-slate-100">
        <button
          disabled={isCompleted || isVerifyingSocial}
          onClick={handleActionClick}
          className={`w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2 ${
            isCompleted
              ? 'bg-slate-100 text-slate-500 border border-slate-200 cursor-default'
              : isVerifyingSocial
              ? 'bg-amber-100 text-amber-800 border border-amber-200 cursor-wait'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Claimed</span>
            </>
          ) : isVerifyingSocial ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-amber-700" />
              <span>Verifying (4s)...</span>
            </>
          ) : (
            <>
              <span>{task.actionText || 'Complete Task'}</span>
              {task.externalUrl ? <ExternalLink className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </>
          )}
        </button>
      </div>
    </div>
  );
};

