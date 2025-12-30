<template>
  <div class="detail-page" v-if="attraction">
    <!-- 头部大图 -->
    <section class="detail-header">
      <div class="header-bg" :style="{ backgroundImage: `url(${attraction.image})` }"></div>
      <div class="header-overlay">
        <div class="container">
          <router-link to="/attractions" class="back-link">← 返回景点列表</router-link>
          <h1>{{ attraction.name }}</h1>
          <div class="header-meta">
            <span class="meta-tag">{{ attraction.tag }}</span>
            <span class="meta-rating">⭐ {{ attraction.rating }}</span>
            <span class="meta-location">📍 {{ attraction.location }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 详情内容 -->
    <section class="detail-content">
      <div class="container">
        <div class="content-grid">
          <!-- 主要内容 -->
          <div class="main-content">
            <div class="content-section">
              <h2>景点介绍</h2>
              <p>{{ attraction.fullDescription }}</p>
            </div>

            <div class="content-section">
              <h2>特色亮点</h2>
              <div class="features-list">
                <span v-for="feature in attraction.features" :key="feature" class="feature-tag">
                  {{ feature }}
                </span>
              </div>
            </div>

            <div class="content-section">
              <h2>游览建议</h2>
              <ul class="tips-list">
                <li>建议游览时间：2-3小时</li>
                <li>最佳拍照时间：清晨或傍晚</li>
                <li>穿着建议：舒适的步行鞋</li>
                <li>携带物品：相机、防晒用品、饮用水</li>
              </ul>
            </div>
          </div>

          <!-- 侧边栏 -->
          <aside class="sidebar">
            <div class="info-card">
              <h3>实用信息</h3>
              <ul class="info-list">
                <li>
                  <span class="info-label">🕐 开放时间</span>
                  <span class="info-value">{{ attraction.openTime }}</span>
                </li>
                <li>
                  <span class="info-label">🎫 门票价格</span>
                  <span class="info-value">{{ attraction.ticket }}</span>
                </li>
                <li>
                  <span class="info-label">📍 所在区域</span>
                  <span class="info-value">{{ attraction.location }}</span>
                </li>
              </ul>
            </div>

            <div class="info-card">
              <h3>交通指南</h3>
              <p class="transport-info">
                可乘坐公交车至古城站下车，步行约10分钟即可到达。
                也可选择打车或骑行前往。
              </p>
            </div>

            <div class="info-card">
              <h3>周边推荐</h3>
              <div class="nearby-list">
                <router-link 
                  v-for="nearby in nearbyAttractions" 
                  :key="nearby.id"
                  :to="`/attraction/${nearby.id}`"
                  class="nearby-item"
                >
                  <img :src="nearby.image" :alt="nearby.name">
                  <span>{{ nearby.name }}</span>
                </router-link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { attractions } from '../data/attractions'

const route = useRoute()

const attraction = computed(() => {
  const id = parseInt(route.params.id)
  return attractions.find(a => a.id === id)
})

const nearbyAttractions = computed(() => {
  if (!attraction.value) return []
  return attractions
    .filter(a => a.id !== attraction.value.id)
    .slice(0, 3)
})
</script>

<style scoped>
.detail-header {
  height: 500px;
  position: relative;
}

.header-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: brightness(0.5);
}

.header-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding-bottom: 3rem;
}

.back-link {
  display: inline-block;
  color: rgba(255,255,255,0.8);
  margin-bottom: 1rem;
  transition: color var(--transition-fast);
}

.back-link:hover {
  color: white;
}

.header-overlay h1 {
  color: white;
  font-size: 3rem;
  margin-bottom: 1rem;
}

.header-meta {
  display: flex;
  gap: 1.5rem;
  color: white;
}

.meta-tag {
  background: var(--accent-color);
  padding: 0.25rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
}

.detail-content {
  padding: 4rem 0;
}

.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 3rem;
}

.content-section {
  margin-bottom: 3rem;
}

.content-section h2 {
  font-size: 1.5rem;
  color: var(--primary-dark);
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--bg-light);
}

.content-section p {
  color: var(--text-muted);
  line-height: 1.8;
}

.features-list {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.feature-tag {
  background: var(--bg-light);
  color: var(--primary-color);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
}

.tips-list {
  color: var(--text-muted);
}

.tips-list li {
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--bg-light);
  padding-left: 1.5rem;
  position: relative;
}

.tips-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--secondary-color);
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.info-card {
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: var(--shadow-sm);
}

.info-card h3 {
  font-size: 1.1rem;
  color: var(--primary-dark);
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--bg-light);
}

.info-list li {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--bg-light);
}

.info-list li:last-child {
  border-bottom: none;
}

.info-label {
  color: var(--text-muted);
}

.info-value {
  font-weight: 600;
  color: var(--primary-dark);
}

.transport-info {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

.nearby-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.nearby-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem;
  border-radius: 8px;
  transition: background var(--transition-fast);
}

.nearby-item:hover {
  background: var(--bg-light);
}

.nearby-item img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
}

.nearby-item span {
  font-weight: 500;
  color: var(--text-dark);
}

@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
  
  .header-overlay h1 {
    font-size: 2rem;
  }
}

@media (max-width: 768px) {
  .detail-header {
    height: 350px;
  }
  
  .header-meta {
    flex-wrap: wrap;
    gap: 0.75rem;
  }
}
</style>
