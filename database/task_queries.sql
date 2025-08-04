-- Glory Boxing Manager - Task Management Queries
-- Useful SQL queries for accessing and managing tasks

USE glory_boxing_tasks;

-- 1. Get all critical tasks (highest priority)
SELECT 
    id,
    title,
    description,
    estimated_hours,
    files_to_update,
    dependencies,
    notes
FROM critical_tasks
ORDER BY created_at;

-- 2. Get all high priority tasks (CRITICAL and HIGH)
SELECT 
    id,
    title,
    description,
    priority,
    estimated_hours,
    files_to_update,
    dependencies,
    notes
FROM high_priority_tasks
ORDER BY priority DESC, created_at;

-- 3. Get tasks by category
SELECT 
    t.id,
    t.title,
    t.description,
    t.priority,
    t.estimated_hours,
    s.name as status,
    t.files_to_update,
    t.dependencies,
    t.notes
FROM tasks t
JOIN task_categories c ON t.category_id = c.id
JOIN task_status s ON t.status_id = s.id
WHERE c.name = 'CRITICAL_FIXES'
ORDER BY t.priority DESC, t.created_at;

-- 4. Get task progress summary by category
SELECT * FROM task_progress_summary;

-- 5. Get tasks that are ready to start (no dependencies or dependencies completed)
SELECT 
    t.id,
    t.title,
    t.description,
    t.priority,
    t.estimated_hours,
    t.files_to_update,
    t.dependencies,
    t.notes
FROM tasks t
JOIN task_status s ON t.status_id = s.id
WHERE s.name = 'NOT_STARTED'
AND (t.dependencies IS NULL OR t.dependencies = '')
ORDER BY t.priority DESC, t.created_at;

-- 6. Get tasks that are blocked (have dependencies)
SELECT 
    t.id,
    t.title,
    t.description,
    t.priority,
    t.dependencies,
    t.notes
FROM tasks t
JOIN task_status s ON t.status_id = s.id
WHERE t.dependencies IS NOT NULL AND t.dependencies != ''
AND s.name = 'NOT_STARTED'
ORDER BY t.priority DESC, t.created_at;

-- 7. Get tasks by estimated hours (for time planning)
SELECT 
    id,
    title,
    description,
    priority,
    estimated_hours,
    files_to_update
FROM tasks
ORDER BY estimated_hours DESC;

-- 8. Get tasks that need specific files updated
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE files_to_update LIKE '%src/app/page.tsx%'
ORDER BY priority DESC;

-- 9. Get tasks by priority and status
SELECT 
    t.id,
    t.title,
    t.description,
    t.priority,
    s.name as status,
    t.estimated_hours,
    t.files_to_update
FROM tasks t
JOIN task_status s ON t.status_id = s.id
WHERE t.priority = 'CRITICAL' AND s.name = 'NOT_STARTED'
ORDER BY t.created_at;

-- 10. Get total estimated hours by category
SELECT 
    c.name as category_name,
    COUNT(t.id) as total_tasks,
    SUM(t.estimated_hours) as total_estimated_hours,
    AVG(t.estimated_hours) as avg_hours_per_task
FROM tasks t
JOIN task_categories c ON t.category_id = c.id
GROUP BY c.id, c.name
ORDER BY total_estimated_hours DESC;

-- 11. Get tasks that need immediate attention (CRITICAL priority, not started)
SELECT 
    id,
    title,
    description,
    estimated_hours,
    files_to_update,
    notes
FROM tasks
WHERE priority = 'CRITICAL' 
AND status_id = (SELECT id FROM task_status WHERE name = 'NOT_STARTED')
ORDER BY created_at;

-- 12. Get tasks grouped by files they need to update
SELECT 
    files_to_update,
    COUNT(*) as task_count,
    GROUP_CONCAT(title SEPARATOR ', ') as task_titles
FROM tasks
WHERE files_to_update IS NOT NULL AND files_to_update != ''
GROUP BY files_to_update
ORDER BY task_count DESC;

-- 13. Get tasks that are in progress
SELECT 
    t.id,
    t.title,
    t.description,
    t.priority,
    t.estimated_hours,
    tp.progress_percentage,
    tp.notes as progress_notes
FROM tasks t
JOIN task_status s ON t.status_id = s.id
LEFT JOIN task_progress tp ON t.id = tp.task_id
WHERE s.name = 'IN_PROGRESS'
ORDER BY t.priority DESC, tp.progress_percentage DESC;

-- 14. Get tasks that are completed
SELECT 
    id,
    title,
    description,
    priority,
    actual_hours,
    completed_date
FROM tasks
WHERE status_id = (SELECT id FROM task_status WHERE name = 'COMPLETED')
ORDER BY completed_date DESC;

-- 15. Get tasks that are overdue (if due_date is set)
SELECT 
    id,
    title,
    description,
    priority,
    due_date,
    DATEDIFF(CURDATE(), due_date) as days_overdue
FROM tasks
WHERE due_date IS NOT NULL AND due_date < CURDATE()
AND status_id != (SELECT id FROM task_status WHERE name = 'COMPLETED')
ORDER BY days_overdue DESC;

-- 16. Get tasks that can be started this week (no dependencies, CRITICAL or HIGH priority)
SELECT 
    id,
    title,
    description,
    priority,
    estimated_hours,
    files_to_update
FROM tasks
WHERE priority IN ('CRITICAL', 'HIGH')
AND status_id = (SELECT id FROM task_status WHERE name = 'NOT_STARTED')
AND (dependencies IS NULL OR dependencies = '')
ORDER BY priority DESC, estimated_hours ASC;

-- 17. Get tasks that need database integration
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE description LIKE '%database%' OR description LIKE '%database integration%'
ORDER BY priority DESC;

-- 18. Get tasks that need UI components
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE files_to_update LIKE '%src/components/%'
ORDER BY priority DESC;

-- 19. Get tasks that need API endpoints
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE files_to_update LIKE '%src/pages/api/%' OR files_to_update LIKE '%src/lib/%'
ORDER BY priority DESC;

-- 20. Get tasks that need AI integration
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE description LIKE '%AI%' OR title LIKE '%AI%'
ORDER BY priority DESC;

-- 21. Update task status (example: mark task as in progress)
-- UPDATE tasks SET status_id = (SELECT id FROM task_status WHERE name = 'IN_PROGRESS') WHERE id = 1;

-- 22. Update task progress (example: update progress percentage)
-- INSERT INTO task_progress (task_id, progress_percentage, notes, updated_by) VALUES (1, 50, 'Halfway done with currency fix', 'Developer');

-- 23. Mark task as completed (example)
-- UPDATE tasks SET 
--     status_id = (SELECT id FROM task_status WHERE name = 'COMPLETED'),
--     completed_date = CURDATE(),
--     actual_hours = 4.0
-- WHERE id = 1;

-- 24. Get tasks that need immediate fixes (CRITICAL priority, specific files)
SELECT 
    id,
    title,
    description,
    files_to_update
FROM tasks
WHERE priority = 'CRITICAL' 
AND (files_to_update LIKE '%src/app/page.tsx%' 
     OR files_to_update LIKE '%src/components/Analytics%'
     OR files_to_update LIKE '%src/components/AdvancedAnalytics%')
ORDER BY created_at;

-- 25. Get tasks that need fighter management integration
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE title LIKE '%Fighter%' OR description LIKE '%fighter%'
ORDER BY priority DESC;

-- 26. Get tasks that need combat engine integration
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE title LIKE '%Combat%' OR description LIKE '%combat%' OR description LIKE '%match%'
ORDER BY priority DESC;

-- 27. Get tasks that need game progression
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE title LIKE '%Game%' OR description LIKE '%game%' OR description LIKE '%progression%'
ORDER BY priority DESC;

-- 28. Get tasks that need revenue system
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE title LIKE '%Revenue%' OR description LIKE '%revenue%' OR description LIKE '%financial%'
ORDER BY priority DESC;

-- 29. Get tasks that need rankings system
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE title LIKE '%Ranking%' OR description LIKE '%ranking%' OR description LIKE '%title%'
ORDER BY priority DESC;

-- 30. Get tasks that need media system
SELECT 
    id,
    title,
    description,
    priority,
    files_to_update
FROM tasks
WHERE title LIKE '%Press%' OR title LIKE '%Media%' OR description LIKE '%press%' OR description LIKE '%media%'
ORDER BY priority DESC; 