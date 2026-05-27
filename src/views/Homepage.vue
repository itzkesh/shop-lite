<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

interface Product {
  id: number
  name: string
  price: number
  quantity: number
  productImage: string
}

const products = ref<Product[]>([])

const getProducts = async () => {
  const res = await fetch('/db/products.json')
  products.value = await res.json()
}

onMounted(() => {
  getProducts()
})
</script>

<template>
  <div class="page">
    <div class="hero">
      <h1>Modern E-Commerce Store</h1>
      <p>Discover quality fashion and lifestyle products</p>
    </div>

    <div class="products">
      <div class="card" v-for="product in products" :key="product.id">
        <div class="image-wrapper">
          <img :src="product.productImage" :alt="product.name" />
        </div>

        <div class="card-content">
          <h2>{{ product.name }}</h2>

          <div class="details">
            <p class="price">${{ product.price }}</p>

            <span class="stock">
              {{ product.quantity }} in stock
            </span>
          </div>

          <RouterLink :to="`/product/${product.id}`">
            <button>View Product</button>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, Helvetica, sans-serif;
}

.page {
  min-height: 100vh;
  background: #f5f7fb;
  padding: 40px;
}

.hero {
  text-align: center;
  margin-bottom: 50px;
}

.hero h1 {
  font-size: 3rem;
  color: #111827;
  margin-bottom: 10px;
}

.hero p {
  color: #6b7280;
  font-size: 1.1rem;
}

.products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
}

.card {
  background: white;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  transition: 0.3s ease;
}

.card:hover {
  transform: translateY(-8px);
}

.image-wrapper {
  overflow: hidden;
}

.card img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  transition: 0.4s;
}

.card:hover img {
  transform: scale(1.05);
}

.card-content {
  padding: 20px;
}

.card-content h2 {
  font-size: 1.3rem;
  color: #111827;
  margin-bottom: 15px;
}

.details {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.price {
  font-size: 1.4rem;
  font-weight: bold;
  color: #2563eb;
}

.stock {
  background: #dcfce7;
  color: #166534;
  padding: 5px 10px;
  border-radius: 30px;
  font-size: 0.85rem;
}

button {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 10px;
  background: #111827;
  color: white;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #2563eb;
}

a {
  text-decoration: none;
}

@media (max-width: 768px) {
  .page {
    padding: 20px;
  }

  .hero h1 {
    font-size: 2rem;
  }
}
</style>