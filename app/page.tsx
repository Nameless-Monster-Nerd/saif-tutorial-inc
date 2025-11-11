'use client';

import  { useState, useEffect } from 'react';
import { BookOpen, Video, CheckCircle, Award, Menu, X, Play, ChevronRight, Star, TrendingUp, Home, Library, User } from 'lucide-react';
import { Course, coursesData, Lesson } from './utils/utils';




export default function LearnHub() {
  const [courses, setCourses] = useState<Course[]>(coursesData);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [view, setView] = useState<'dashboard' | 'course' | 'lesson'>('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [points, setPoints] = useState(0);
  const [streak, setStreak] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('learningProgress');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setCourses(data.courses || coursesData);
        setPoints(data.points || 0);
        setStreak(data.streak || 0);
      } catch (e) {
        console.error('Error loading saved data:', e);
      }
    }
  }, []);

  const saveProgress = (updatedCourses: Course[], newPoints: number, newStreak: number) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('learningProgress', JSON.stringify({
        courses: updatedCourses,
        points: newPoints,
        streak: newStreak
      }));
    }
  };

  const completeLesson = (courseId: number, lessonId: number) => {
    const updatedCourses = courses.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          lessons: course.lessons.map(lesson => {
            if (lesson.id === lessonId && !lesson.completed) {
              const newPoints = points + 10;
              const newStreak = streak + 1;
              setPoints(newPoints);
              setStreak(newStreak);
              
              const newCourses = courses.map(c => 
                c.id === courseId 
                  ? { ...c, lessons: c.lessons.map(l => l.id === lessonId ? { ...l, completed: true } : l) }
                  : c
              );
              saveProgress(newCourses, newPoints, newStreak);
              
              return { ...lesson, completed: true };
            }
            return lesson;
          })
        };
      }
      return course;
    });
    setCourses(updatedCourses);
  };

  const getProgress = (course: Course): number => {
    const completed = course.lessons.filter(l => l.completed).length;
    return Math.round((completed / course.lessons.length) * 100);
  };

  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedLessons = courses.reduce((sum, c) => 
    sum + c.lessons.filter(l => l.completed).length, 0
  );

  if (!mounted) {
    return null;
  }

  const Dashboard = () => (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome back, Learner!</h1>
        <p className="text-gray-600">Continue your learning journey</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8" />
            <span className="text-3xl font-bold">{points}</span>
          </div>
          <p className="text-blue-100">Total Points</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8" />
            <span className="text-3xl font-bold">{streak}</span>
          </div>
          <p className="text-orange-100">Day Streak</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Award className="w-8 h-8" />
            <span className="text-3xl font-bold">{completedLessons}/{totalLessons}</span>
          </div>
          <p className="text-green-100">Lessons Completed</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map(course => (
          <div 
            key={course.id}
            onClick={() => {
              setSelectedCourse(course);
              setView('course');
            }}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer overflow-hidden"
          >
            <div className={`${course.color} h-2`}></div>
            <div className="p-6">
              <div className="flex items-center mb-4">
                <span className="text-4xl mr-4">{course.icon}</span>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
                  <p className="text-sm text-gray-600">{course.lessons.length} lessons</p>
                </div>
                <ChevronRight className="text-gray-400" />
              </div>
              <div className="mb-2">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{getProgress(course)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`${course.color} h-2 rounded-full transition-all`}
                    style={{ width: `${getProgress(course)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const CourseView = () => {
    if (!selectedCourse) return null;
    
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <button 
          onClick={() => setView('dashboard')}
          className="mb-6 text-blue-600 hover:text-blue-700 font-medium flex items-center"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
          <div className={`${selectedCourse.color} p-8 text-white`}>
            <span className="text-6xl block mb-4">{selectedCourse.icon}</span>
            <h1 className="text-3xl font-bold mb-2">{selectedCourse.title}</h1>
            <p className="text-white/90">{selectedCourse.lessons.length} lessons • {getProgress(selectedCourse)}% complete</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-4">Lessons</h2>
        <div className="space-y-3">
          {selectedCourse.lessons.map((lesson, idx) => (
            <div 
              key={lesson.id}
              onClick={() => {
                setSelectedLesson(lesson);
                setView('lesson');
              }}
              className={`bg-white rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer p-4 border-2 ${
                lesson.completed ? 'border-green-500 bg-green-50' : 'border-transparent'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full ${selectedCourse.color} flex items-center justify-center text-white font-bold mr-4`}>
                  {lesson.completed ? <CheckCircle className="w-6 h-6" /> : idx + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{lesson.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      {lesson.type === 'video' ? <Video className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                      {lesson.type === 'video' ? 'Video' : 'Exercise'}
                    </span>
                    <span>{lesson.duration}</span>
                  </div>
                </div>
                <ChevronRight className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const LessonView = () => {
    if (!selectedLesson || !selectedCourse) return null;
    
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <button 
          onClick={() => setView('course')}
          className="mb-6 text-blue-600 hover:text-blue-700 font-medium flex items-center"
        >
          ← Back to Course
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 aspect-video flex items-center justify-center">
            <div className="text-center text-white">
              <Play className="w-20 h-20 mx-auto mb-4 opacity-80" />
              <p className="text-lg opacity-80">Video Player</p>
            </div>
          </div>

          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{selectedLesson.title}</h1>
            <div className="flex items-center gap-4 text-gray-600 mb-6">
              <span className="flex items-center gap-1">
                {selectedLesson.type === 'video' ? <Video className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
                {selectedLesson.type === 'video' ? 'Video Lesson' : 'Practice Exercise'}
              </span>
              <span>{selectedLesson.duration}</span>
            </div>

            <div className="prose max-w-none mb-8">
              <p className="text-gray-700 leading-relaxed">
                This lesson covers important concepts that will help you master {selectedCourse.title}. 
                Take your time to understand the material and practice the exercises to reinforce your learning.
              </p>
            </div>

            {!selectedLesson.completed && (
              <button 
                onClick={() => {
                  completeLesson(selectedCourse.id, selectedLesson.id);
                }}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <CheckCircle className="w-5 h-5" />
                Mark as Complete (+10 points)
              </button>
            )}

            {selectedLesson.completed && (
              <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4 flex items-center gap-3 text-green-800">
                <CheckCircle className="w-6 h-6" />
                <span className="font-semibold">Lesson Completed!</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-800">Saif Tutorial Inc</span>
          </div>
          
          <nav className="hidden md:flex gap-6">
            <button 
              onClick={() => setView('dashboard')}
              className={`font-medium flex items-center gap-2 ${view === 'dashboard' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
            >
              <Home className="w-4 h-4" />
              Dashboard
            </button>
            <button className="text-gray-600 hover:text-gray-800 font-medium flex items-center gap-2">
              <Library className="w-4 h-4" />
              Library
            </button>
            <button className="text-gray-600 hover:text-gray-800 font-medium flex items-center gap-2">
              <User className="w-4 h-4" />
              Profile
            </button>
          </nav>

          <button 
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t bg-white p-4">
            <button 
              onClick={() => { setView('dashboard'); setMenuOpen(false); }}
              className="block w-full text-left py-2 text-gray-700 hover:text-blue-600 flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              Dashboard
            </button>
            <button className="block w-full text-left py-2 text-gray-700 flex items-center gap-2">
              <Library className="w-4 h-4" />
              Library
            </button>
            <button className="block w-full text-left py-2 text-gray-700 flex items-center gap-2">
              <User className="w-4 h-4" />
              Profile
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        {view === 'dashboard' && <Dashboard />}
        {view === 'course' && <CourseView />}
        {view === 'lesson' && <LessonView />}
      </main>
    </div>
  );
}