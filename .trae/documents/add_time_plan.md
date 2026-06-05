## 待办事项添加时间功能 - 实施计划

### 1. 需求分析
用户希望在待办事项应用中显示时间信息，包括：
- 任务创建时间
- 任务完成时间（对于已完成的任务）

### 2. 当前状态
- 数据模型已包含 `createdAt` 字段（创建时间戳）
- 数据模型已包含 `updatedAt` 字段（更新时间戳，在切换完成状态时更新）
- 但界面未显示这些时间信息

### 3. 实施步骤

#### 步骤1: 添加时间格式化函数
在 `app.js` 中添加 `formatTime()` 函数，将时间戳转换为友好的显示格式：
- 显示相对时间（如"刚刚"、"5分钟前"、"1小时前"）
- 对于超过24小时的时间，显示具体日期时间

#### 步骤2: 更新任务项渲染逻辑
修改 `renderTodos()` 函数中的任务项 HTML 结构：
- 在任务标题下方添加创建时间显示
- 对于已完成的任务，同时显示完成时间

#### 步骤3: 添加时间显示样式
在 `style.css` 中添加 `.task-time` 样式类：
- 小字体、灰色文字
- 与优先级标签同行显示或单独一行

### 4. 文件修改清单

| 文件 | 修改内容 |
|------|----------|
| app.js | 添加 formatTime 函数，更新 renderTodos 中的 HTML |
| style.css | 添加 .task-time 样式 |

### 5. 具体代码变更

#### app.js 变更：
```javascript
// 新增时间格式化函数
function formatTime(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
  
  const date = new Date(timestamp);
  return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
}

// 更新 renderTodos 中的任务项 HTML
item.innerHTML = `
  <div class="checkbox ${todo.completed ? 'checked' : ''}" data-id="${todo.id}"></div>
  <div class="task-content">
    <p class="task-title">${escapeHtml(todo.title)}</p>
    <div class="task-meta">
      <span class="priority-badge ${todo.priority}">${getPriorityLabel(todo.priority)}</span>
      <span class="task-time">创建: ${formatTime(todo.createdAt)}</span>
      ${todo.completed ? `<span class="task-time completed-time">完成: ${formatTime(todo.updatedAt)}</span>` : ''}
    </div>
  </div>
  <button class="delete-btn" data-id="${todo.id}">×</button>
`;
```

#### style.css 变更：
```css
.task-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  flex-wrap: wrap;
}

.task-time {
  font-size: 0.7rem;
  color: #9ca3af;
}

.task-time.completed-time {
  color: #22c55e;
}
```

### 6. 预期效果
- 每个任务项下方显示创建时间
- 已完成的任务额外显示完成时间
- 时间格式友好易读