#!/usr/bin/env node

const mysql = require('mysql2/promise');

// Database configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'glory_boxing_tasks'
};

// Create database connection
async function createConnection() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    console.log('✅ Connected to Glory Boxing Tasks database');
    return connection;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.log('💡 Make sure MySQL is running and the database exists');
    process.exit(1);
  }
}

// Main function to handle different commands
async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command) {
    showHelp();
    return;
  }

  const connection = await createConnection();

  try {
    switch (command) {
      case 'critical':
        await showCriticalTasks(connection);
        break;
      case 'high':
        await showHighPriorityTasks(connection);
        break;
      case 'ready':
        await showReadyTasks(connection);
        break;
      case 'blocked':
        await showBlockedTasks(connection);
        break;
      case 'progress':
        await showProgressSummary(connection);
        break;
      case 'files':
        const file = args[1];
        if (!file) {
          console.log('❌ Please specify a file to search for');
          return;
        }
        await showTasksByFile(connection, file);
        break;
      case 'category':
        const category = args[1];
        if (!category) {
          console.log('❌ Please specify a category');
          return;
        }
        await showTasksByCategory(connection, category);
        break;
      case 'hours':
        await showTasksByHours(connection);
        break;
      case 'start':
        const taskId = args[1];
        if (!taskId) {
          console.log('❌ Please specify a task ID to start');
          return;
        }
        await startTask(connection, taskId);
        break;
      case 'complete':
        const completeTaskId = args[1];
        if (!completeTaskId) {
          console.log('❌ Please specify a task ID to complete');
          return;
        }
        await completeTask(connection, completeTaskId);
        break;
      case 'update':
        const updateTaskId = args[1];
        const progress = args[2];
        if (!updateTaskId || !progress) {
          console.log('❌ Please specify task ID and progress percentage');
          return;
        }
        await updateTaskProgress(connection, updateTaskId, progress);
        break;
      default:
        showHelp();
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await connection.end();
  }
}

// Show critical tasks
async function showCriticalTasks(connection) {
  console.log('\n🚨 CRITICAL TASKS (Highest Priority)\n');
  const [rows] = await connection.execute(`
    SELECT id, title, description, estimated_hours, files_to_update, dependencies, notes
    FROM critical_tasks
    ORDER BY created_at
  `);
  
  if (rows.length === 0) {
    console.log('No critical tasks found');
    return;
  }

  rows.forEach(task => {
    console.log(`📋 Task #${task.id}: ${task.title}`);
    console.log(`   Description: ${task.description}`);
    console.log(`   Estimated Hours: ${task.estimated_hours}`);
    console.log(`   Files: ${task.files_to_update || 'None specified'}`);
    console.log(`   Dependencies: ${task.dependencies || 'None'}`);
    console.log(`   Notes: ${task.notes || 'None'}`);
    console.log('');
  });
}

// Show high priority tasks
async function showHighPriorityTasks(connection) {
  console.log('\n🔥 HIGH PRIORITY TASKS (CRITICAL & HIGH)\n');
  const [rows] = await connection.execute(`
    SELECT id, title, description, priority, estimated_hours, files_to_update, dependencies, notes
    FROM high_priority_tasks
    ORDER BY priority DESC, created_at
  `);
  
  if (rows.length === 0) {
    console.log('No high priority tasks found');
    return;
  }

  rows.forEach(task => {
    const priorityIcon = task.priority === 'CRITICAL' ? '🚨' : '🔥';
    console.log(`${priorityIcon} Task #${task.id}: ${task.title} (${task.priority})`);
    console.log(`   Description: ${task.description}`);
    console.log(`   Estimated Hours: ${task.estimated_hours}`);
    console.log(`   Files: ${task.files_to_update || 'None specified'}`);
    console.log(`   Dependencies: ${task.dependencies || 'None'}`);
    console.log(`   Notes: ${task.notes || 'None'}`);
    console.log('');
  });
}

// Show tasks ready to start
async function showReadyTasks(connection) {
  console.log('\n✅ TASKS READY TO START (No Dependencies)\n');
  const [rows] = await connection.execute(`
    SELECT t.id, t.title, t.description, t.priority, t.estimated_hours, t.files_to_update, t.dependencies, t.notes
    FROM tasks t
    JOIN task_status s ON t.status_id = s.id
    WHERE s.name = 'NOT_STARTED'
    AND (t.dependencies IS NULL OR t.dependencies = '')
    ORDER BY t.priority DESC, t.created_at
  `);
  
  if (rows.length === 0) {
    console.log('No tasks ready to start');
    return;
  }

  rows.forEach(task => {
    const priorityIcon = task.priority === 'CRITICAL' ? '🚨' : task.priority === 'HIGH' ? '🔥' : '📋';
    console.log(`${priorityIcon} Task #${task.id}: ${task.title} (${task.priority})`);
    console.log(`   Description: ${task.description}`);
    console.log(`   Estimated Hours: ${task.estimated_hours}`);
    console.log(`   Files: ${task.files_to_update || 'None specified'}`);
    console.log(`   Notes: ${task.notes || 'None'}`);
    console.log('');
  });
}

// Show blocked tasks
async function showBlockedTasks(connection) {
  console.log('\n🚫 BLOCKED TASKS (Have Dependencies)\n');
  const [rows] = await connection.execute(`
    SELECT t.id, t.title, t.description, t.priority, t.dependencies, t.notes
    FROM tasks t
    JOIN task_status s ON t.status_id = s.id
    WHERE t.dependencies IS NOT NULL AND t.dependencies != ''
    AND s.name = 'NOT_STARTED'
    ORDER BY t.priority DESC, t.created_at
  `);
  
  if (rows.length === 0) {
    console.log('No blocked tasks found');
    return;
  }

  rows.forEach(task => {
    const priorityIcon = task.priority === 'CRITICAL' ? '🚨' : task.priority === 'HIGH' ? '🔥' : '📋';
    console.log(`${priorityIcon} Task #${task.id}: ${task.title} (${task.priority})`);
    console.log(`   Description: ${task.description}`);
    console.log(`   Dependencies: ${task.dependencies}`);
    console.log(`   Notes: ${task.notes || 'None'}`);
    console.log('');
  });
}

// Show progress summary
async function showProgressSummary(connection) {
  console.log('\n📊 PROGRESS SUMMARY BY CATEGORY\n');
  const [rows] = await connection.execute(`
    SELECT * FROM task_progress_summary
  `);
  
  if (rows.length === 0) {
    console.log('No progress data found');
    return;
  }

  rows.forEach(category => {
    const percentage = category.completion_percentage;
    const progressBar = getProgressBar(percentage);
    console.log(`📁 ${category.category_name}`);
    console.log(`   ${progressBar} ${percentage}%`);
    console.log(`   Total: ${category.total_tasks} | Completed: ${category.completed_tasks} | In Progress: ${category.in_progress_tasks} | Not Started: ${category.not_started_tasks}`);
    console.log('');
  });
}

// Show tasks by file
async function showTasksByFile(connection, file) {
  console.log(`\n📁 TASKS FOR FILE: ${file}\n`);
  const [rows] = await connection.execute(`
    SELECT id, title, description, priority, files_to_update
    FROM tasks
    WHERE files_to_update LIKE ?
    ORDER BY priority DESC
  `, [`%${file}%`]);
  
  if (rows.length === 0) {
    console.log(`No tasks found for file: ${file}`);
    return;
  }

  rows.forEach(task => {
    const priorityIcon = task.priority === 'CRITICAL' ? '🚨' : task.priority === 'HIGH' ? '🔥' : '📋';
    console.log(`${priorityIcon} Task #${task.id}: ${task.title} (${task.priority})`);
    console.log(`   Description: ${task.description}`);
    console.log(`   Files: ${task.files_to_update}`);
    console.log('');
  });
}

// Show tasks by category
async function showTasksByCategory(connection, category) {
  console.log(`\n📁 TASKS IN CATEGORY: ${category.toUpperCase()}\n`);
  const [rows] = await connection.execute(`
    SELECT t.id, t.title, t.description, t.priority, t.estimated_hours, s.name as status, t.files_to_update, t.dependencies, t.notes
    FROM tasks t
    JOIN task_categories c ON t.category_id = c.id
    JOIN task_status s ON t.status_id = s.id
    WHERE c.name = ?
    ORDER BY t.priority DESC, t.created_at
  `, [category.toUpperCase()]);
  
  if (rows.length === 0) {
    console.log(`No tasks found in category: ${category}`);
    return;
  }

  rows.forEach(task => {
    const priorityIcon = task.priority === 'CRITICAL' ? '🚨' : task.priority === 'HIGH' ? '🔥' : '📋';
    console.log(`${priorityIcon} Task #${task.id}: ${task.title} (${task.priority})`);
    console.log(`   Description: ${task.description}`);
    console.log(`   Status: ${task.status}`);
    console.log(`   Estimated Hours: ${task.estimated_hours}`);
    console.log(`   Files: ${task.files_to_update || 'None specified'}`);
    console.log(`   Dependencies: ${task.dependencies || 'None'}`);
    console.log(`   Notes: ${task.notes || 'None'}`);
    console.log('');
  });
}

// Show tasks by estimated hours
async function showTasksByHours(connection) {
  console.log('\n⏰ TASKS BY ESTIMATED HOURS\n');
  const [rows] = await connection.execute(`
    SELECT id, title, description, priority, estimated_hours, files_to_update
    FROM tasks
    ORDER BY estimated_hours DESC
  `);
  
  if (rows.length === 0) {
    console.log('No tasks found');
    return;
  }

  rows.forEach(task => {
    const priorityIcon = task.priority === 'CRITICAL' ? '🚨' : task.priority === 'HIGH' ? '🔥' : '📋';
    console.log(`${priorityIcon} Task #${task.id}: ${task.title} (${task.priority})`);
    console.log(`   Description: ${task.description}`);
    console.log(`   Estimated Hours: ${task.estimated_hours}`);
    console.log(`   Files: ${task.files_to_update || 'None specified'}`);
    console.log('');
  });
}

// Start a task
async function startTask(connection, taskId) {
  try {
    await connection.execute(`
      UPDATE tasks 
      SET status_id = (SELECT id FROM task_status WHERE name = 'IN_PROGRESS') 
      WHERE id = ?
    `, [taskId]);
    
    console.log(`✅ Task #${taskId} marked as IN_PROGRESS`);
  } catch (error) {
    console.error('❌ Error starting task:', error.message);
  }
}

// Complete a task
async function completeTask(connection, taskId) {
  try {
    await connection.execute(`
      UPDATE tasks 
      SET 
        status_id = (SELECT id FROM task_status WHERE name = 'COMPLETED'),
        completed_date = CURDATE()
      WHERE id = ?
    `, [taskId]);
    
    console.log(`✅ Task #${taskId} marked as COMPLETED`);
  } catch (error) {
    console.error('❌ Error completing task:', error.message);
  }
}

// Update task progress
async function updateTaskProgress(connection, taskId, progress) {
  try {
    await connection.execute(`
      INSERT INTO task_progress (task_id, progress_percentage, notes, updated_by) 
      VALUES (?, ?, ?, ?)
    `, [taskId, progress, `Progress updated to ${progress}%`, 'Developer']);
    
    console.log(`✅ Task #${taskId} progress updated to ${progress}%`);
  } catch (error) {
    console.error('❌ Error updating task progress:', error.message);
  }
}

// Show help
function showHelp() {
  console.log(`
🎯 Glory Boxing Manager - Task Manager

USAGE: node task_manager.js <command> [options]

COMMANDS:
  critical              Show all critical tasks
  high                  Show all high priority tasks (CRITICAL & HIGH)
  ready                 Show tasks ready to start (no dependencies)
  blocked               Show blocked tasks (have dependencies)
  progress              Show progress summary by category
  files <filename>      Show tasks for a specific file
  category <category>   Show tasks in a specific category
  hours                 Show tasks ordered by estimated hours
  start <taskId>        Mark a task as IN_PROGRESS
  complete <taskId>     Mark a task as COMPLETED
  update <taskId> <progress>  Update task progress percentage

EXAMPLES:
  node task_manager.js critical
  node task_manager.js files src/app/page.tsx
  node task_manager.js category CRITICAL_FIXES
  node task_manager.js start 1
  node task_manager.js update 1 50

CATEGORIES:
  CRITICAL_FIXES, CORE_GAME_INTEGRATION, FIGHTER_MANAGEMENT,
  MATCH_EVENT_SYSTEM, RANKINGS_TITLES, PRESS_MEDIA,
  AI_SYSTEMS, GAMEPLAY_SYSTEMS, ANALYTICS_REPORTING,
  UI_UX_POLISH, TESTING_DEPLOYMENT
  `);
}

// Create progress bar
function getProgressBar(percentage) {
  const filled = Math.round(percentage / 10);
  const empty = 10 - filled;
  return '█'.repeat(filled) + '░'.repeat(empty);
}

// Run the main function
main().catch(console.error); 