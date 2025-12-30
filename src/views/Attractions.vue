<template>
  <div class="attractions-page">
    <!-- 页面头部 -->
    <section class="page-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <h1>潮州景点</h1>
        <p>探索千年古城的历史文化遗迹</p>
      </div>
    </section>

    <!-- 筛选区域 -->
    <section class="filter-section">
      <div class="container">
        <div class="filter-tags">
          <button 
            v-for="tag in tags" 
            :key="tag"
            :class="['filter-tag', { active: activeTag === tag }]"
            @click="activeTag = tag"
          >
            {{ tag }}
          </button>
        </div>
      </div>
    </section>

    <!-- 景点列表 -->
    <section class="attractions-list">
      <div class="container">
        <div class="attractions-grid">
          <AttractionCard 
            v-for="attraction in filteredAttractions" 
            :key="attraction.id"
            :attraction="attraction"
            class="fade-in"
          />
        </div>
      </div>
    </section>

    <!-- 旅游贴士 -->
    <section class="tips-section">
      <div class="container">
        <h2 class="section-title">旅游贴士</h2>
        <div class="tips-grid">
          <div class="tip-card">
            <span class="tip-icon">🕐</span>
            <h3>最佳时间</h3>
            <p>春秋两季（3-5月、9-11月）气候宜人，是游览潮州的最佳时节。</p>
          </div>
          <div class="tip-card">
            <span class="tip-icon">🚗</span>
            <h3>交通指南</h3>
            <p>可乘高铁至潮汕站，或飞机至揭阳潮汕机场，再转乘公交或打车前往。</p>
          </div>
          <div class="tip-card">
            <span class="tip-icon">🎫</span>
            <h3>门票信息</h3>
            <p>部分景点免费开放，建议提前在官方平台预约购票。</p>
          </div>
          <div class="tip-card">
            <span class="tip-icon">📸</span>
            <h3>拍照打卡</h3>
            <p>广济桥夜景、牌坊街古韵、开元寺古刹都是绝佳的拍照地点。</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AttractionCard from '../components/AttractionCard.vue'
import { attractions } from '../data/attractions'

const tags = ['全部', '世界遗产', '千年古刹', '历史街区', '文化圣地', '古城遗址', '古村落']
const activeTag = ref('全部')

const filteredAttractions = computed(() => {
  if (activeTag.value === '全部') {
    return attractions
  }
  return attractions.filter(a => a.tag === activeTag.value)
})
</script>

<style scoped>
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
  background: url('https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1920&h=600&fit=crop') center/cover;
  filter: brightness(0.6);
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

.filter-section {
  padding: 2rem 0;
  background: white;
  position: sticky;
  top: 60px;
  z-index: 100;
  box-shadow: var(--shadow-sm);
}

.filter-tags {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-tag {
  padding: 0.5rem 1.5rem;
  border: 2px solid var(--primary-color);
  border-radius: 25px;
  background: transparent;
  color: var(--primary-color);
  font-size: 0.95rem;
  transition: all var(--transition-fast);
}

.filter-tag:hover,
.filter-tag.active {
  background: var(--primary-color);
  color: white;
}

.attractions-list {
  padding: 4rem 0;
}

.attractions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.tips-section {
  padding: 4rem 0;
  background: var(--bg-light);
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.tip-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
}

.tip-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}

.tip-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 1rem;
}

.tip-card h3 {
  color: var(--primary-dark);
  margin-bottom: 0.75rem;
}

.tip-card p {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .attractions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .tips-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .header-content h1 {
    font-size: 2rem;
  }
  
  .attractions-grid,
  .tips-grid {
    grid-template-columns: 1fr;
  }
  
  .filter-tags {
    gap: 0.5rem;
  }
  
  .filter-tag {
    padding: 0.4rem 1rem;
    font-size: 0.85rem;
  }
}
</style>
