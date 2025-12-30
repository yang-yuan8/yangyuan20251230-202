<template>
  <div class="about-page">
    <!-- 页面头部 -->
    <section class="page-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <h1>关于潮州</h1>
        <p>千年古城 岭海名邦</p>
      </div>
    </section>

    <!-- 城市简介 -->
    <section class="city-intro section">
      <div class="container">
        <div class="intro-grid">
          <div class="intro-text">
            <h2 class="section-title">城市概况</h2>
            <p>
              潮州市位于广东省东部，东邻福建省，是国家历史文化名城，
              中国优秀旅游城市，中国瓷都，中国工艺美术之都。
            </p>
            <p>
              潮州历史悠久，始建于东晋咸和六年（331年），距今已有1600多年历史。
              这里是潮汕文化的发源地和核心区域，素有"岭海名邦"、"海滨邹鲁"之美誉。
            </p>
            <p>
              潮州古城保存完好，是广东省保存最完整的古城之一。
              广济桥、开元寺、牌坊街等历史遗迹星罗棋布，
              潮州工夫茶、潮绣、潮剧等非物质文化遗产璀璨夺目。
            </p>
          </div>
          <div class="intro-stats">
            <div class="stat-card">
              <span class="stat-icon">📍</span>
              <div class="stat-info">
                <span class="stat-value">3614</span>
                <span class="stat-label">平方公里</span>
              </div>
            </div>
            <div class="stat-card">
              <span class="stat-icon">👥</span>
              <div class="stat-info">
                <span class="stat-value">265</span>
                <span class="stat-label">万人口</span>
              </div>
            </div>
            <div class="stat-card">
              <span class="stat-icon">🏛️</span>
              <div class="stat-info">
                <span class="stat-value">1600+</span>
                <span class="stat-label">年历史</span>
              </div>
            </div>
            <div class="stat-card">
              <span class="stat-icon">🎭</span>
              <div class="stat-info">
                <span class="stat-value">15+</span>
                <span class="stat-label">项非遗</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 历史沿革 -->
    <section class="history section">
      <div class="container">
        <h2 class="section-title">历史沿革</h2>
        <p class="section-subtitle">千年古城的历史足迹</p>
        
        <div class="timeline">
          <div class="timeline-item" v-for="(event, index) in timeline" :key="index">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <span class="timeline-year">{{ event.year }}</span>
              <h3>{{ event.title }}</h3>
              <p>{{ event.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 地理位置 -->
    <section class="location section">
      <div class="container">
        <h2 class="section-title">地理位置</h2>
        <p class="section-subtitle">粤东门户 闽粤交界</p>
        
        <div class="location-content">
          <div class="location-info">
            <div class="info-item">
              <span class="info-icon">🌍</span>
              <div>
                <h4>地理坐标</h4>
                <p>东经116°22′-117°11′，北纬23°26′-24°14′</p>
              </div>
            </div>
            <div class="info-item">
              <span class="info-icon">🏔️</span>
              <div>
                <h4>地形地貌</h4>
                <p>北部多山，南部为韩江三角洲平原</p>
              </div>
            </div>
            <div class="info-item">
              <span class="info-icon">🌡️</span>
              <div>
                <h4>气候特点</h4>
                <p>亚热带季风气候，年均温21.4℃</p>
              </div>
            </div>
            <div class="info-item">
              <span class="info-icon">🚄</span>
              <div>
                <h4>交通枢纽</h4>
                <p>高铁、机场、高速公路四通八达</p>
              </div>
            </div>
          </div>
          <div class="location-map">
            <div class="map-placeholder">
              <span>🗺️</span>
              <p>潮州位于广东省东部</p>
              <p>毗邻汕头、揭阳、梅州</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 荣誉称号 -->
    <section class="honors section">
      <div class="container">
        <h2 class="section-title">荣誉称号</h2>
        <p class="section-subtitle">潮州的城市名片</p>
        
        <div class="honors-grid">
          <div class="honor-card" v-for="honor in honors" :key="honor.id">
            <span class="honor-icon">{{ honor.icon }}</span>
            <h3>{{ honor.title }}</h3>
            <p>{{ honor.year }}年获得</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 联系我们 -->
    <section class="contact section">
      <div class="container">
        <h2 class="section-title">联系我们</h2>
        <p class="section-subtitle">欢迎来到潮州</p>
        
        <div class="contact-grid">
          <div class="contact-card">
            <span class="contact-icon">📞</span>
            <h3>旅游咨询热线</h3>
            <p>0768-12345678</p>
          </div>
          <div class="contact-card">
            <span class="contact-icon">📧</span>
            <h3>电子邮箱</h3>
            <p>tourism@chaozhou.gov.cn</p>
          </div>
          <div class="contact-card">
            <span class="contact-icon">📍</span>
            <h3>旅游服务中心</h3>
            <p>潮州市湘桥区牌坊街</p>
          </div>
          <div class="contact-card">
            <span class="contact-icon">🕐</span>
            <h3>服务时间</h3>
            <p>每天 09:00 - 18:00</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const timeline = ref([
  {
    year: '331年',
    title: '建城之始',
    description: '东晋咸和六年，设立海阳县，潮州建城历史由此开始。'
  },
  {
    year: '591年',
    title: '潮州得名',
    description: '隋开皇十一年，改义安郡为潮州，"潮州"之名由此而来。'
  },
  {
    year: '819年',
    title: '韩愈治潮',
    description: '唐代大文学家韩愈被贬为潮州刺史，兴学育才，影响深远。'
  },
  {
    year: '1171年',
    title: '广济桥始建',
    description: '南宋乾道七年，开始建造广济桥，历时57年建成。'
  },
  {
    year: '1986年',
    title: '历史文化名城',
    description: '潮州被国务院公布为第二批国家历史文化名城。'
  },
  {
    year: '2004年',
    title: '中国瓷都',
    description: '潮州被中国轻工业联合会授予"中国瓷都"称号。'
  }
])

const honors = ref([
  { id: 1, icon: '🏛️', title: '国家历史文化名城', year: 1986 },
  { id: 2, icon: '🎯', title: '中国优秀旅游城市', year: 2000 },
  { id: 3, icon: '🏺', title: '中国瓷都', year: 2004 },
  { id: 4, icon: '🎨', title: '中国工艺美术之都', year: 2014 },
  { id: 5, icon: '🍵', title: '中国工夫茶之乡', year: 2008 },
  { id: 6, icon: '🎭', title: '中国潮剧之乡', year: 2006 }
])
</script>

<style scoped>
.section {
  padding: 5rem 0;
}

.page-header {
  height: 400px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-bg {
  position: absolute;
  inset: 0;
  background: url('https://images.unsplash.com/photo-1537531383496-f4749b8032cf?w=1920&h=600&fit=crop') center/cover;
  filter: brightness(0.5);
}

.header-content {
  position: relative;
  z-index: 1;
  text-align: center;
  color: white;
}

.header-content h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.header-content p {
  font-size: 1.2rem;
  opacity: 0.9;
}

/* 城市简介 */
.city-intro {
  background: white;
}

.intro-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.intro-text p {
  color: var(--text-muted);
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.intro-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.stat-card {
  background: var(--bg-light);
  padding: 1.5rem;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all var(--transition-normal);
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}

.stat-icon {
  font-size: 2.5rem;
}

.stat-value {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary-color);
}

.stat-label {
  color: var(--text-muted);
  font-size: 0.9rem;
}

/* 历史沿革 */
.history {
  background: var(--bg-light);
}

.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  padding-left: 30px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--primary-color);
}

.timeline-item {
  position: relative;
  padding-bottom: 2rem;
  padding-left: 30px;
}

.timeline-dot {
  position: absolute;
  left: -36px;
  top: 5px;
  width: 12px;
  height: 12px;
  background: var(--primary-color);
  border-radius: 50%;
  border: 3px solid var(--bg-light);
}

.timeline-year {
  display: inline-block;
  background: var(--primary-color);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.timeline-content h3 {
  color: var(--primary-dark);
  margin-bottom: 0.5rem;
}

.timeline-content p {
  color: var(--text-muted);
  line-height: 1.6;
}

/* 地理位置 */
.location {
  background: white;
}

.location-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.location-info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.info-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-light);
  border-radius: 12px;
}

.info-icon {
  font-size: 2rem;
}

.info-item h4 {
  color: var(--primary-dark);
  margin-bottom: 0.25rem;
}

.info-item p {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.map-placeholder {
  background: var(--bg-light);
  border-radius: 16px;
  height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.map-placeholder span {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.map-placeholder p {
  color: var(--text-muted);
}

/* 荣誉称号 */
.honors {
  background: var(--bg-light);
}

.honors-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.honor-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
}

.honor-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}

.honor-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 1rem;
}

.honor-card h3 {
  color: var(--primary-dark);
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.honor-card p {
  color: var(--text-muted);
  font-size: 0.9rem;
}

/* 联系我们 */
.contact {
  background: white;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.contact-card {
  background: var(--bg-light);
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  transition: all var(--transition-normal);
}

.contact-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}

.contact-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 1rem;
}

.contact-card h3 {
  color: var(--primary-dark);
  font-size: 1rem;
  margin-bottom: 0.5rem;
}

.contact-card p {
  color: var(--text-muted);
  font-size: 0.9rem;
}

/* 响应式 */
@media (max-width: 1024px) {
  .intro-grid,
  .location-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .honors-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .contact-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .header-content h1 {
    font-size: 2rem;
  }
  
  .intro-stats {
    grid-template-columns: 1fr;
  }
  
  .honors-grid,
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
