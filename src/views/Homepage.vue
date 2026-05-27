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
      <h1>Modern Store</h1>
      <p>Shop premium fashion products</p>
    </div>

    <div class="products">
      <div class="card" v-for="product in products" :key="product.id">
        <img :src="product.productImage" :alt="product.name" />

        <div class="content">
          <h2>{{ product.name }}</h2>

          <p class="price">${{ product.price }}</p>

          <p class="stock">
            {{ product.quantity }} Available
          </p>

          <RouterLink :to="`/product/${product.id}`">
            <button>
              View Product
            </button>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family:Arial;
}

.page{
  min-height:100vh;
  background:#f3f4f6;
  padding:40px;
}

.hero{
  text-align:center;
  margin-bottom:50px;
}

.hero h1{
  font-size:3rem;
  margin-bottom:10px;
}

.hero p{
  color:gray;
}

.products{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
  gap:25px;
}

.card{
  background:white;
  border-radius:20px;
  overflow:hidden;
  box-shadow:0 5px 20px rgba(0,0,0,0.1);
  transition:0.3s;
}

.card:hover{
  transform:translateY(-5px);
}

.card img{
  width:100%;
  height:250px;
  object-fit:cover;
}

.content{
  padding:20px;
}

.content h2{
  margin-bottom:10px;
}

.price{
  color:#2563eb;
  font-size:1.4rem;
  font-weight:bold;
  margin-bottom:10px;
}

.stock{
  color:gray;
  margin-bottom:20px;
}

button{
  width:100%;
  padding:12px;
  border:none;
  border-radius:10px;
  background:#111827;
  color:white;
  cursor:pointer;
  transition:0.3s;
}

button:hover{
  background:#2563eb;
}

a{
  text-decoration:none;
}
</style>