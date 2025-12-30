<template>
  <div class="home">
    <!-- 英雄区域 -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1 class="hero-title">千年古城 魅力潮州</h1>
        <p class="hero-subtitle">探索岭南文化瑰宝，感受潮州独特风情</p>
        <div class="hero-buttons">
          <router-link to="/attractions" class="btn btn-primary">探索景点</router-link>
          <router-link to="/culture" class="btn btn-outline hero-btn-outline">了解文化</router-link>
        </div>
      </div>
      <div class="hero-scroll">
        <span>向下滚动</span>
        <div class="scroll-indicator"></div>
      </div>
    </section>

    <!-- 简介区域 -->
    <section class="intro section">
      <div class="container">
        <div class="intro-content">
          <div class="intro-text">
            <h2 class="section-title">潮州印象</h2>
            <p>
              潮州，位于广东省东部，是国家历史文化名城，有着1600多年的建城历史。
              这里是潮汕文化的发源地，素有"岭海名邦"、"海滨邹鲁"之美誉。
            </p>
            <p>
              潮州古城保存完好，广济桥、开元寺、牌坊街等历史遗迹星罗棋布；
              潮州工夫茶、潮绣、潮剧等非物质文化遗产璀璨夺目；
              潮州美食更是享誉海内外，让人流连忘返。
            </p>
            <router-link to="/about" class="btn btn-primary">了解更多</router-link>
          </div>
          <div class="intro-stats">
            <div class="stat-item">
              <span class="stat-number">1600+</span>
              <span class="stat-label">年建城历史</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">23</span>
              <span class="stat-label">座古牌坊</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">15+</span>
              <span class="stat-label">项非遗文化</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">100+</span>
              <span class="stat-label">种特色美食</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 热门景点 -->
    <section class="attractions section">
      <div class="container">
        <h2 class="section-title">热门景点</h2>
        <p class="section-subtitle">探索潮州最具代表性的历史文化景点</p>
        <div class="attractions-grid">
          <AttractionCard 
            v-for="attraction in featuredAttractions" 
            :key="attraction.id"
            :attraction="attraction"
          />
        </div>
        <div class="section-more">
          <router-link to="/attractions" class="btn btn-outline">查看全部景点</router-link>
        </div>
      </div>
    </section>

    <!-- 文化特色 -->
    <section class="culture section">
      <div class="container">
        <h2 class="section-title">文化特色</h2>
        <p class="section-subtitle">感受潮州深厚的文化底蕴</p>
        <div class="culture-grid">
          <div 
            v-for="culture in cultures" 
            :key="culture.id" 
            class="culture-card"
          >
            <div class="culture-icon">{{ culture.icon }}</div>
            <h3>{{ culture.name }}</h3>
            <p>{{ culture.description }}</p>
          </div>
        </div>
        <div class="section-more">
          <router-link to="/culture" class="btn btn-outline">探索更多文化</router-link>
        </div>
      </div>
    </section>

    <!-- 美食推荐 -->
    <section class="food section">
      <div class="container">
        <h2 class="section-title">美食推荐</h2>
        <p class="section-subtitle">品尝地道的潮州风味</p>
        <div class="food-grid">
          <div 
            v-for="food in featuredFoods" 
            :key="food.id" 
            class="food-card card"
          >
            <div class="food-image">
              <img :src="food.image" :alt="food.name" loading="lazy">
            </div>
            <div class="food-content">
              <h3>{{ food.name }}</h3>
              <p>{{ food.description }}</p>
              <span class="food-price">{{ food.price }}</span>
            </div>
          </div>
        </div>
        <div class="section-more">
          <router-link to="/food" class="btn btn-outline">查看全部美食</router-link>
        </div>
      </div>
    </section>

    <!-- 行程推荐 -->
    <section class="itinerary section">
      <div class="container">
        <h2 class="section-title">推荐行程</h2>
        <p class="section-subtitle">精心规划的潮州之旅</p>
        <div class="itinerary-cards">
          <div class="itinerary-card">
            <div class="itinerary-day">Day 1</div>
            <h3>古城探秘</h3>
            <ul>
              <li>上午：牌坊街漫步</li>
              <li>中午：品尝潮州小吃</li>
              <li>下午：开元寺祈福</li>
              <li>晚上：广济桥灯光秀</li>
            </ul>
          </div>
          <div class="itinerary-card">
            <div class="itinerary-day">Day 2</div>
            <h3>文化之旅</h3>
            <ul>
              <li>上午：韩文公祠</li>
              <li>中午：潮州卤水</li>
              <li>下午：龙湖古寨</li>
              <li>晚上：潮州工夫茶体验</li>
            </ul>
          </div>
          <div class="itinerary-card">
            <div class="itinerary-day">Day 3</div>
            <h3>休闲时光</h3>
            <ul>
              <li>上午：古城墙骑行</li>
              <li>中午：砂锅粥</li>
              <li>下午：购买手信</li>
              <li>晚上：返程</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import AttractionCard from '../components/AttractionCard.vue'
import { attractions, cultures, foods } from '../data/attractions'

const featuredAttractions = computed(() => attractions.slice(0, 3))
const featuredFoods = computed(() => foods.slice(0, 3))
</script>

<style scoped>
.section {
  padding: 5rem 0;
}

/* 英雄区域 */
.hero {
  height: 100vh;
  min-height: 600px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: url('https://images.unsplash.com/photo-1537531383496-f4749b8032cf?w=1920&h=1080&fit=crop') center/cover;
  filter: brightness(0.7);
}

.hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--gradient-hero);
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  color: white;
  padding: 0 20px;
  animation: fadeIn 1s ease;
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.hero-btn-outline {
  border-color: white;
  color: white;
}

.hero-btn-outline:hover {
  background: white;
  color: var(--primary-dark);
}

.hero-scroll {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  text-align: center;
  font-size: 0.9rem;
  animation: float 2s ease-in-out infinite;
}

.scroll-indicator {
  width: 24px;
  height: 40px;
  border: 2px solid white;
  border-radius: 12px;
  margin: 10px auto 0;
  position: relative;
}

.scroll-indicator::after {
  content: '';
  width: 4px;
  height: 8px;
  background: white;
  border-radius: 2px;
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  animation: scrollDown 1.5s ease-in-out infinite;
}

@keyframes scrollDown {
  0%, 100% { opacity: 1; top: 6px; }
  50% { opacity: 0.5; top: 20px; }
}

/* 简介区域 */
.intro {
  background: white;
}

.intro-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.intro-text p {
  color: var(--text-muted);
  margin-bottom: 1.5rem;
  line-height: 1.8;
}

.intro-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.stat-item {
  text-align: center;
  padding: 2rem;
  background: var(--bg-light);
  border-radius: 16px;
  transition: transform var(--transition-normal);
}

.stat-item:hover {
  transform: translateY(-5px);
}

.stat-number {
  display: block;
  font-size: 3rem;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 0.5rem;
}

.stat-label {
  color: var(--text-muted);
}

/* 景点区域 */
.attractions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.section-more {
  text-align: center;
  margin-top: 3rem;
}

/* 文化区域 */
.culture {
  background: var(--bg-light);
}

.culture-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.culture-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-sm);
}

.culture-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.culture-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.culture-card h3 {
  font-size: 1.25rem;
  color: var(--primary-dark);
  margin-bottom: 0.75rem;
}

.culture-card p {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

/* 美食区域 */
.food-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.food-image {
  height: 200px;
  overflow: hidden;
}

.food-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.food-card:hover .food-image img {
  transform: scale(1.1);
}

.food-content {
  padding: 1.5rem;
}

.food-content h3 {
  font-size: 1.2rem;
  color: var(--primary-dark);
  margin-bottom: 0.5rem;
}

.food-content p {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 1rem;
  line-height: 1.6;
}

.food-price {
  color: var(--accent-color);
  font-weight: 600;
}

/* 行程区域 */
.itinerary {
  background: var(--bg-dark);
  color: white;
}

.itinerary .section-title {
  color: white;
}

.itinerary .section-title::after {
  background: var(--secondary-color);
}

.itinerary .section-subtitle {
  color: rgba(255,255,255,0.7);
}

.itinerary-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.itinerary-card {
  background: rgba(255,255,255,0.1);
  padding: 2rem;
  border-radius: 16px;
  backdrop-filter: blur(10px);
  transition: all var(--transition-normal);
}

.itinerary-card:hover {
  background: rgba(255,255,255,0.15);
  transform: translateY(-5px);
}

.itinerary-day {
  display: inline-block;
  background: var(--secondary-color);
  color: var(--bg-dark);
  padding: 0.25rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.itinerary-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.itinerary-card ul {
  color: rgba(255,255,255,0.8);
}

.itinerary-card li {
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.itinerary-card li:last-child {
  border-bottom: none;
}

/* 响应式 */
@media (max-width: 1024px) {
  .hero-title {
    font-size: 3rem;
  }
  
  .intro-content {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  
  .attractions-grid,
  .food-grid,
  .itinerary-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .culture-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .attractions-grid,
  .food-grid,
  .culture-grid,
  .itinerary-cards {
    grid-template-columns: 1fr;
  }
  
  .intro-stats {
    grid-template-columns: 1fr 1fr;
  }
  
  .stat-number {
    font-size: 2rem;
  }
}
</style>
