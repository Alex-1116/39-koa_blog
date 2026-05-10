const mockArticles = [
  {
    _id: 'mock-1',
    title: '在 Docker 中恢复这个旧博客项目',
    desc: '这个项目当前仓库只包含前端代码，Docker 环境下默认回退到本地 mock 数据，方便直接预览点滴模块。',
    createtime: '2026-05-10T10:00:00.000Z',
    pics: ['/uploads/1559707398363.jpg'],
    content: `
      <p>当前仓库没有包含原始的 Koa 服务端，因此直接请求 <code>/api/artical/list</code> 时会超时。</p>
      <p>为了让页面在 Docker 中可以直接查看，我增加了本地 mock 数据回退逻辑。</p>
      <p>如果后续你补上后端服务，只需要关闭 mock 开关，就可以恢复真实数据访问。</p>
    `,
  },
  {
    _id: 'mock-2',
    title: '点滴模块本地兜底说明',
    desc: '当文章接口不可用时，首页会展示这组内置文章，详情页也可以正常打开。',
    createtime: '2026-05-09T08:30:00.000Z',
    pics: ['/uploads/1554100100559.jpg'],
    content: `
      <p>首页的文章列表和文章详情现在都支持本地 mock 数据。</p>
      <p>这样即使后端没有启动，页面也不会一直转圈或报 504。</p>
      <p>这适合当前这个只拿到前端仓库的运行场景。</p>
    `,
  },
  {
    _id: 'mock-3',
    title: '后续接入真实后端的方式',
    desc: '如果你之后把原始 Koa 接口补进来，可以把容器里的 mock 开关关闭，继续走代理访问真实 API。',
    createtime: '2026-05-08T06:20:00.000Z',
    pics: [],
    content: `
      <p>建议把 Koa 服务运行在宿主机或另一个容器中，并保证前端可以访问到对应接口。</p>
      <p>当前代理默认目标是 <code>http://host.docker.internal:8082</code>。</p>
      <p>只要后端正常启动，前端就可以从 mock 模式切回真实模式。</p>
    `,
  },
];

export function getMockArticleList(page = 0, size = 15) {
  const start = page * size;
  const end = start + size;
  return {
    list: mockArticles.slice(start, end),
    count: mockArticles.length,
  };
}

export function getMockArticleDetail(id) {
  return mockArticles.find(item => item._id === id) || mockArticles[0];
}
