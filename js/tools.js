// AI 工具数据
const tools = [
  {
    "name": "ChatGPT",
    "category": "AI 对话",
    "description": "OpenAI 开发的强大 AI 对话助手，可以回答问题、写作、编程等",
    "url": "https://chat.openai.com",
    "tags": [
      "对话",
      "写作",
      "编程"
    ]
  },
  {
    "name": "Midjourney",
    "category": "AI 绘画",
    "description": "领先的 AI 图像生成工具，通过文字描述创建精美图像",
    "url": "https://midjourney.com",
    "tags": [
      "绘画",
      "设计",
      "创意"
    ]
  },
  {
    "name": "Notion AI",
    "category": "AI 写作",
    "description": "集成在 Notion 中的 AI 写作助手，帮助撰写文档、总结内容",
    "url": "https://notion.so",
    "tags": [
      "写作",
      "笔记",
      "办公"
    ]
  },
  {
    "name": "GitHub Copilot",
    "category": "AI 编程",
    "description": "AI 编程助手，自动完成代码，提高开发效率",
    "url": "https://github.com/features/copilot",
    "tags": [
      "编程",
      "开发",
      "效率"
    ]
  },
  {
    "name": "Runway",
    "category": "AI 视频",
    "description": "AI 视频编辑和生成工具，让视频制作更简单",
    "url": "https://runwayml.com",
    "tags": [
      "视频",
      "编辑",
      "创意"
    ]
  }
];

// 渲染工具卡片
function renderTools() {
    const container = document.getElementById('tools-container');
    
    tools.forEach(tool => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.innerHTML = `
            <h3>${tool.name}</h3>
            <span class="category">${tool.category}</span>
            <p class="description">${tool.description}</p>
            <a href="${tool.url}" target="_blank" rel="noopener">访问网站 →</a>
        `;
        container.appendChild(card);
    });
}

// 页面加载完成后渲染
document.addEventListener('DOMContentLoaded', renderTools);
