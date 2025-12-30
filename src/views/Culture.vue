<template>
  <div class="culture-page">
    <!-- 页面头部 -->
    <section class="page-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <h1>潮州文化</h1>
        <p>千年传承的岭南文化瑰宝</p>
      </div>
    </section>

    <!-- 文化概述 -->
    <section class="culture-intro section">
      <div class="container">
        <div class="intro-content">
          <div class="intro-text">
            <h2 class="section-title">文化底蕴</h2>
            <p>
              潮州文化是中华文化的重要组成部分，以其独特的语言、音乐、戏剧、工艺、美食等闻名于世。
              潮州方言保留了大量古汉语词汇和发音，被语言学家称为"古汉语的活化石"。
            </p>
            <p>
              潮州拥有众多国家级非物质文化遗产，包括潮州工夫茶、潮绣、潮剧、潮州音乐、潮州木雕等，
              这些文化瑰宝代代相传，至今仍焕发着勃勃生机。
            </p>
          </div>
          <div class="intro-image">
            <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=400&fit=crop" alt="潮州文化">
          </div>
        </div>
      </div>
    </section>

    <!-- 非遗文化 -->
    <section class="heritage section">
      <div class="container">
        <h2 class="section-title">非遗瑰宝</h2>
        <p class="section-subtitle">国家级非物质文化遗产</p>
        
        <div class="heritage-grid">
          <div class="heritage-card" v-for="item in heritageItems" :key="item.id">
            <div class="heritage-image">
              <img :src="item.image" :alt="item.name" loading="lazy">
              <div class="heritage-overlay">
                <span class="heritage-level">{{ item.level }}</span>
              </div>
            </div>
            <div class="heritage-content">
              <h3>{{ item.name }}</h3>
              <p>{{ item.description }}</p>
              <div class="heritage-meta">
                <span>📅 {{ item.year }}年入选</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 工夫茶文化 -->
    <section class="tea-culture section">
      <div class="container">
        <div class="tea-content">
          <div class="tea-info">
            <h2 class="section-title">工夫茶道</h2>
            <p>
              潮州工夫茶是中国茶道的活化石，以其精细的冲泡技艺和独特的品饮方式闻名于世。
              "工夫"二字，既指冲泡茶叶所需的时间和技巧，也体现了潮州人对生活品质的追求。
            </p>
            <div class="tea-steps">
              <div class="step">
                <span class="step-num">01</span>
                <div class="step-content">
                  <h4>治器</h4>
                  <p>温杯烫盏，准备茶具</p>
                </div>
              </div>
              <div class="step">
                <span class="step-num">02</span>
                <div class="step-content">
                  <h4>纳茶</h4>
                  <p>取茶入壶，量适中</p>
                </div>
              </div>
              <div class="step">
                <span class="step-num">03</span>
                <div class="step-content">
                  <h4>候汤</h4>
                  <p>水沸如蟹眼，温度适宜</p>
                </div>
              </div>
              <div class="step">
                <span class="step-num">04</span>
                <div class="step-content">
                  <h4>冲点</h4>
                  <p>高冲低斟，关公巡城</p>
                </div>
              </div>
            </div>
          </div>
          <div class="tea-image">
            <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=500&fit=crop" alt="工夫茶">
          </div>
        </div>
      </div>
    </section>

    <!-- 潮剧艺术 -->
    <section class="opera section">
      <div class="container">
        <h2 class="section-title">潮剧艺术</h2>
        <p class="section-subtitle">岭南戏曲的璀璨明珠</p>
        
        <div class="opera-content">
          <div class="opera-image">
            <img src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=500&fit=crop" alt="潮剧">
          </div>
          <div class="opera-info">
            <p>
              潮剧是广东三大剧种之一，用潮州方言演唱，有着400多年的历史。
              潮剧唱腔优美婉转，表演细腻传神，以其独特的艺术魅力享誉海内外。
            </p>
            <div class="opera-features">
              <div class="feature">
                <span class="feature-icon">🎭</span>
                <span>唱腔优美</span>
              </div>
              <div class="feature">
                <span class="feature-icon">👘</span>
                <span>服饰华丽</span>
              </div>
              <div class="feature">
                <span class="feature-icon">💃</span>
                <span>表演细腻</span>
              </div>
              <div class="feature">
                <span class="feature-icon">🎵</span>
                <span>音乐独特</span>
              </div>
            </div>
            <p>
              经典剧目有《陈三五娘》《苏六娘》《荔镜记》等，
              这些剧目讲述了潮汕地区的民间故事，深受观众喜爱。
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 传统工艺 -->
    <section class="crafts section">
      <div class="container">
        <h2 class="section-title">传统工艺</h2>
        <p class="section-subtitle">匠心独运的艺术瑰宝</p>
        
        <div class="crafts-grid">
          <div class="craft-card" v-for="craft in crafts" :key="craft.id">
            <div class="craft-icon">{{ craft.icon }}</div>
            <h3>{{ craft.name }}</h3>
            <p>{{ craft.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const heritageItems = ref([
  {
    id: 1,
    name: '潮州工夫茶艺',
    description: '中国茶道的活化石，以精细的冲泡技艺和独特的品饮方式闻名。',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=400&fit=crop',
    level: '国家级',
    year: 2008
  },
  {
    id: 2,
    name: '潮绣',
    description: '中国四大名绣之一，以金银线绣和垫高绣著称，图案精美绝伦。',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
    level: '国家级',
    year: 2006
  },
  {
    id: 3,
    name: '潮剧',
    description: '广东三大剧种之一，用潮州方言演唱，唱腔优美，表演细腻。',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    level: '国家级',
    year: 2006
  },
  {
    id: 4,
    name: '潮州音乐',
    description: '中国古典音乐的活化石，包括弦诗乐、锣鼓乐等多种形式。',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=400&fit=crop',
    level: '国家级',
    year: 2006
  }
])

const crafts = ref([
  {
    id: 1,
    name: '潮州木雕',
    description: '以精细的雕刻技艺著称，多用于建筑装饰和家具制作，被誉为"东方艺术明珠"。',
    icon: '🪵'
  },
  {
    id: 2,
    name: '潮州陶瓷',
    description: '历史悠久，以枫溪陶瓷最为著名，产品远销海内外。',
    icon: '🏺'
  },
  {
    id: 3,
    name: '潮州嵌瓷',
    description: '用彩色瓷片镶嵌成各种图案，多用于寺庙、祠堂的屋顶装饰。',
    icon: '🎨'
  },
  {
    id: 4,
    name: '潮州剪纸',
    description: '以精细著称，图案多为吉祥寓意，是潮汕民俗活动的重要装饰。',
    icon: '✂️'
  },
  {
    id: 5,
    name: '潮州花灯',
    description: '造型精美，色彩艳丽，是元宵节等传统节日的重要装饰。',
    icon: '🏮'
  },
  {
    id: 6,
    name: '潮州铁枝木偶',
    description: '独特的木偶戏形式，以铁枝操控木偶，表演生动有趣。',
    icon: '🎪'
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
  background: url('https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1920&h=600&fit=crop') center/cover;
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

/* 文化概述 */
.culture-intro {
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
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.intro-image img {
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
}

/* 非遗文化 */
.heritage {
  background: var(--bg-light);
}

.heritage-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.heritage-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  display: grid;
  grid-template-columns: 200px 1fr;
  transition: all var(--transition-normal);
}

.heritage-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}

.heritage-image {
  position: relative;
  height: 200px;
}

.heritage-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.heritage-overlay {
  position: absolute;
  top: 10px;
  left: 10px;
}

.heritage-level {
  background: var(--accent-color);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
}

.heritage-content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.heritage-content h3 {
  font-size: 1.25rem;
  color: var(--primary-dark);
  margin-bottom: 0.5rem;
}

.heritage-content p {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.heritage-meta {
  color: var(--text-muted);
  font-size: 0.85rem;
}

/* 工夫茶文化 */
.tea-culture {
  background: white;
}

.tea-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.tea-info p {
  color: var(--text-muted);
  line-height: 1.8;
  margin-bottom: 2rem;
}

.tea-steps {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.step {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.step-num {
  font-size: 2rem;
  font-weight: 700;
  color: var(--secondary-color);
  line-height: 1;
}

.step-content h4 {
  color: var(--primary-dark);
  margin-bottom: 0.25rem;
}

.step-content p {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin: 0;
}

.tea-image img {
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
}

/* 潮剧艺术 */
.opera {
  background: var(--bg-light);
}

.opera-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.opera-image img {
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
}

.opera-info p {
  color: var(--text-muted);
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.opera-features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.feature {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: white;
  border-radius: 8px;
}

.feature-icon {
  font-size: 1.5rem;
}

/* 传统工艺 */
.crafts {
  background: white;
}

.crafts-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.craft-card {
  background: var(--bg-light);
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  transition: all var(--transition-normal);
}

.craft-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}

.craft-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.craft-card h3 {
  font-size: 1.2rem;
  color: var(--primary-dark);
  margin-bottom: 0.75rem;
}

.craft-card p {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

/* 响应式 */
@media (max-width: 1024px) {
  .intro-content,
  .tea-content,
  .opera-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .heritage-grid {
    grid-template-columns: 1fr;
  }
  
  .heritage-card {
    grid-template-columns: 1fr;
  }
  
  .heritage-image {
    height: 200px;
  }
  
  .crafts-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .header-content h1 {
    font-size: 2rem;
  }
  
  .tea-steps {
    grid-template-columns: 1fr;
  }
  
  .crafts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
