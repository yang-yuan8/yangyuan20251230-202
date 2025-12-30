<template>
  <router-link :to="`/attraction/${attraction.id}`" class="card attraction-card">
    <div class="card-image">
      <img :src="attraction.image" :alt="attraction.name" loading="lazy">
      <div class="card-overlay">
        <span class="card-tag">{{ attraction.tag }}</span>
      </div>
    </div>
    <div class="card-content">
      <h3 class="card-title">{{ attraction.name }}</h3>
      <p class="card-desc">{{ attraction.description }}</p>
      <div class="card-footer">
        <span class="card-location">📍 {{ attraction.location }}</span>
        <span class="card-rating">⭐ {{ attraction.rating }}</span>
      </div>
    </div>
  </router-link>
</template>

<script setup>
defineProps({
  attraction: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.attraction-card {
  display: block;
  cursor: pointer;
}

.card-image {
  position: relative;
  height: 220px;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.attraction-card:hover .card-image img {
  transform: scale(1.1);
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.5));
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  padding: 1rem;
}

.card-tag {
  background: var(--accent-color);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
}

.card-content {
  padding: 1.5rem;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--primary-dark);
  margin-bottom: 0.5rem;
}

.card-desc {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.card-rating {
  color: var(--secondary-color);
  font-weight: 600;
}
</style>
