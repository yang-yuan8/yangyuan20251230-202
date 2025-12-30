<template>
  <div class="food-page">
    <!-- 页面头部 -->
    <section class="page-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <h1>潮州美食</h1>
        <p>品尝地道的潮汕风味</p>
      </div>
    </section>

    <!-- 美食概述 -->
    <section class="food-intro section">
      <div class="container">
        <div class="intro-content">
          <h2 class="section-title">舌尖上的潮州</h2>
          <p class="intro-text">
            潮州菜是中国八大菜系之一粤菜的重要组成部分，以其精细的刀工、独特的调味和讲究的火候闻名于世。
            潮州美食注重原汁原味，善用海鲜，口味清淡鲜美，被誉为"最好的中华料理"。
          </p>
          <div class="food-tags">
            <span class="food-tag">🦐 海鲜鲜美</span>
            <span class="food-tag">🍜 粿品丰富</span>
            <span class="food-tag">🥘 卤水独特</span>
            <span class="food-tag">🍵 茶配点心</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 特色美食 -->
    <section class="featured-food section">
      <div class="container">
        <h2 class="section-title">特色美食</h2>
        <p class="section-subtitle">不可错过的潮州味道</p>
        
        <div class="food-grid">
          <div 
            v-for="food in foods" 
            :key="food.id" 
            class="food-card card"
          >
            <div class="food-image">
              <img :src="food.image" :alt="food.name" loading="lazy">
              <div class="food-price-tag">{{ food.price }}</div>
            </div>
            <div class="food-content">
              <h3>{{ food.name }}</h3>
              <p>{{ food.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 美食分类 -->
    <section class="food-categories section">
      <div class="container">
        <h2 class="section-title">美食分类</h2>
        <p class="section-subtitle">丰富多样的潮州风味</p>
        
        <div class="categories-grid">
          <div class="category-card" v-for="category in categories" :key="category.id">
            <div class="category-icon">{{ category.icon }}</div>
            <h3>{{ category.name }}</h3>
            <ul class="category-items">
              <li v-for="item in category.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 美食街推荐 -->
    <section class="food-streets section">
      <div class="container">
        <h2 class="section-title">美食街推荐</h2>
        <p class="section-subtitle">寻找地道美味的好去处</p>
        
        <div class="streets-grid">
          <div class="street-card" v-for="street in streets" :key="street.id">
            <div class="street-image">
              <img :src="street.image" :alt="street.name" loading="lazy">
            </div>
            <div class="street-content">
              <h3>{{ street.name }}</h3>
              <p class="street-location">📍 {{ street.location }}</p>
              <p class="street-desc">{{ street.description }}</p>
              <div class="street-specialties">
                <span v-for="specialty in street.specialties" :key="specialty" class="specialty-tag">
                  {{ specialty }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 美食贴士 -->
    <section class="food-tips section">
      <div class="container">
        <h2 class="section-title">美食贴士</h2>
        <div class="tips-grid">
          <div class="tip-item">
            <span class="tip-icon">⏰</span>
            <div class="tip-content">
              <h4>最佳时间</h4>
              <p>早餐推荐肠粉、粿品；午餐尝试卤水、牛肉丸；晚餐品尝砂锅粥、海鲜。</p>
            </div>
          </div>
          <div class="tip-item">
            <span class="tip-icon">💡</span>
            <div class="tip-content">
              <h4>点餐建议</h4>
              <p>潮州菜份量适中，建议多人同行，可以品尝更多种类的美食。</p>
            </div>
          </div>
          <div class="tip-item">
            <span class="tip-icon">🍵</span>
            <div class="tip-content">
              <h4>配茶习惯</h4>
              <p>潮州人用餐习惯配工夫茶，可以解腻消食，增添用餐乐趣。</p>
            </div>
          </div>
          <div class="tip-item">
            <span class="tip-icon">🎁</span>
            <div class="tip-content">
              <h4>手信推荐</h4>
              <p>老香黄、腐乳饼、凤凰单丛茶等都是不错的伴手礼选择。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { foods } from '../data/attractions'

const categories = ref([
  {
    id: 1,
    name: '粿品类',
    icon: '🥟',
    items: ['红桃粿', '鼠曲粿', '菜头粿', '笋粿', '韭菜粿']
  },
  {
    id: 2,
    name: '卤水类',
    icon: '🍖',
    items: ['卤鹅', '卤猪脚', '卤豆腐', '卤鸡蛋', '卤肉']
  },
  {
    id: 3,
    name: '海鲜类',
    icon: '🦐',
    items: ['生腌虾蛄', '白灼虾', '蒸鱼', '蚝烙', '鱼饭']
  },
  {
    id: 4,
    name: '甜品类',
    icon: '🍮',
    items: ['鸭母捻', '清心丸', '芋泥', '绿豆爽', '杏仁茶']
  }
])

const streets = ref([
  {
    id: 1,
    name: '牌坊街美食区',
    location: '湘桥区牌坊街',
    description: '潮州古城最热闹的美食街，汇集了各种传统小吃和特色餐厅。',
    image: 'https://images.unsplash.com/photo-1470004914212-05527e49370b?w=600&h=400&fit=crop',
    specialties: ['肠粉', '牛肉丸', '甜汤']
  },
  {
    id: 2,
    name: '西马路美食街',
    location: '湘桥区西马路',
    description: '当地人最爱的美食聚集地，价格实惠，味道正宗。',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop',
    specialties: ['卤鹅', '粿品', '砂锅粥']
  },
  {
    id: 3,
    name: '开元路小吃街',
    location: '湘桥区开元路',
    description: '靠近开元寺，是品尝潮州传统小吃的好去处。',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&h=400&fit=crop',
    specialties: ['春卷', '蚝烙', '糖葱薄饼']
  }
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
  background: url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&h=600&fit=crop') center/cover;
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

/* 美食概述 */
.food-intro {
  background: white;
  text-align: center;
}

.intro-text {
  max-width: 800px;
  margin: 0 auto 2rem;
  color: var(--text-muted);
  line-height: 1.8;
  font-size: 1.1rem;
}

.food-tags {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.food-tag {
  background: var(--bg-light);
  padding: 0.75rem 1.5rem;
  border-radius: 30px;
  font-size: 1rem;
  color: var(--primary-dark);
}

/* 特色美食 */
.featured-food {
  background: var(--bg-light);
}

.food-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.food-card {
  overflow: hidden;
}

.food-image {
  height: 220px;
  position: relative;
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

.food-price-tag {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: var(--accent-color);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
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
  line-height: 1.6;
}

/* 美食分类 */
.food-categories {
  background: white;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.category-card {
  background: var(--bg-light);
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  transition: all var(--transition-normal);
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}

.category-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.category-card h3 {
  font-size: 1.2rem;
  color: var(--primary-dark);
  margin-bottom: 1rem;
}

.category-items {
  text-align: left;
}

.category-items li {
  padding: 0.5rem 0;
  color: var(--text-muted);
  border-bottom: 1px dashed rgba(0,0,0,0.1);
}

.category-items li:last-child {
  border-bottom: none;
}

/* 美食街推荐 */
.food-streets {
  background: var(--bg-light);
}

.streets-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.street-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
}

.street-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}

.street-image {
  height: 180px;
  overflow: hidden;
}

.street-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.street-card:hover .street-image img {
  transform: scale(1.1);
}

.street-content {
  padding: 1.5rem;
}

.street-content h3 {
  font-size: 1.2rem;
  color: var(--primary-dark);
  margin-bottom: 0.5rem;
}

.street-location {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 0.75rem;
}

.street-desc {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.street-specialties {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.specialty-tag {
  background: var(--bg-light);
  color: var(--primary-color);
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
}

/* 美食贴士 */
.food-tips {
  background: white;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.tip-item {
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  background: var(--bg-light);
  border-radius: 16px;
}

.tip-icon {
  font-size: 2.5rem;
  flex-shrink: 0;
}

.tip-content h4 {
  color: var(--primary-dark);
  margin-bottom: 0.5rem;
}

.tip-content p {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

/* 响应式 */
@media (max-width: 1024px) {
  .food-grid,
  .streets-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .header-content h1 {
    font-size: 2rem;
  }
  
  .food-grid,
  .categories-grid,
  .streets-grid,
  .tips-grid {
    grid-template-columns: 1fr;
  }
  
  .food-tags {
    flex-direction: column;
    align-items: center;
  }
}
</style>
