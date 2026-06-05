## 1. Architecture Design
```mermaid
flowchart LR
    A[Browser] --> B[React Frontend]
    B --> C[LocalStorage]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- Initialization Tool: vite-init
- State Management: Zustand
- Database: LocalStorage (前端存储)
- Icons: lucide-react

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 待办事项主页 |

## 4. API Definitions
无需后端API，使用LocalStorage进行数据持久化

## 5. Server Architecture Diagram
不适用，纯前端应用

## 6. Data Model

### 6.1 Data Model Definition
```mermaid
classDiagram
    class Todo {
        +string id
        +string title
        +Priority priority
        +boolean completed
        +number createdAt
        +number updatedAt
    }
    
    class Priority {
        <<enumeration>>
        HIGH
        MEDIUM
        LOW
    }
```

### 6.2 Data Definition Language
```typescript
interface Todo {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}
```

## 7. Project Structure
```
src/
├── components/
│   ├── TodoForm.tsx      # 添加任务表单
│   ├── TodoItem.tsx      # 单个任务项组件
│   ├── TodoList.tsx      # 任务列表组件
│   └── SortSelector.tsx  # 排序选择器
├── store/
│   └── todoStore.ts      # Zustand状态管理
├── types/
│   └── index.ts          # 类型定义
├── utils/
│   └── storage.ts        # LocalStorage工具函数
├── App.tsx               # 主应用组件
├── main.tsx              # 入口文件
└── index.css             # 全局样式
```

## 8. Feature Implementation

### 8.1 添加任务
1. 用户在表单输入任务名称
2. 选择优先级（高/中/低）
3. 点击添加按钮
4. 生成唯一ID，保存到LocalStorage

### 8.2 排序功能
支持以下排序方式：
- 按优先级排序（高→中→低）
- 按创建时间排序（新→旧）
- 按状态排序（未完成→已完成）

### 8.3 状态切换
点击复选框切换任务完成状态

### 8.4 删除任务
点击删除按钮移除任务
