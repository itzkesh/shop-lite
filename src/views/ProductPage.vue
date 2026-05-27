<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

interface Product {
  id: number
  name: string
  price: number
  quantity: number
  productImage: string
}

const route = useRoute()

const product = ref<Product | null>(null)

const getProduct = async () => {
  const res = await fetch('/db/products.json')
  const data = await res.json()

  product.value = data.find(
    (item: Product) => item.id === Number(route.params.id)
  )
}

onMounted(() => {
  getProduct()
})
</script>

<template>
  <div class="page" v-if="product">
    <RouterLink to="/" class="back-btn">
      ← Back To Store
    </RouterLink>

    <div class="product-container">
      <div class="image-section">
        <img
          :src="product.productImage"
          :alt="product.name"
        />
      </div>

      <div class="content">
        <span class="badge">
          New Arrival
        </span>

        <h1>
          {{ product.name }}
        </h1>

        <p class="description">
          This premium quality product is designed
          for comfort, style, and durability.
          Perfect for everyday use.
        </p>

        <h2>
          ${{ product.price }}
        </h2>

        <div class="stock-box">
          <span>Stock Available</span>

          <strong>
            {{ product.quantity }}
          </strong>
        </div>

        <div class="buttons">
          <button class="cart-btn">
            Add To Cart
          </button>

          <button class="buy-btn">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="not-found">
    <h1>Product Not Found</h1>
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

.back-btn{
  display:inline-block;
  margin-bottom:30px;
  text-decoration:none;
  color:#2563eb;
  font-weight:bold;
}

.product-container{
  background:white;
  border-radius:25px;
  padding:40px;
  display:flex;
  gap:50px;
  align-items:center;
  box-shadow:0 5px 20px rgba(0,0,0,0.1);
}

.image-section{
  flex:1;
}

.image-section img{
  width:100%;
  border-radius:20px;
  object-fit:cover;
}

.content{
  flex:1;
}

.badge{
  display:inline-block;
  background:#dbeafe;
  color:#1d4ed8;
  padding:8px 14px;
  border-radius:30px;
  margin-bottom:20px;
}

.content h1{
  font-size:3rem;
  margin-bottom:20px;
  color:#111827;
}

.description{
  color:gray;
  line-height:1.7;
  margin-bottom:25px;
}

.content h2{
  color:#2563eb;
  font-size:2.5rem;
  margin-bottom:25px;
}

.stock-box{
  display:flex;
  align-items:center;
  gap:10px;
  margin-bottom:30px;
}

.stock-box span{
  color:gray;
}

.stock-box strong{
  background:#dcfce7;
  color:#166534;
  padding:8px 14px;
  border-radius:30px;
}

.buttons{
  display:flex;
  gap:15px;
}

button{
  padding:14px 24px;
  border:none;
  border-radius:10px;
  cursor:pointer;
  font-size:1rem;
  transition:0.3s;
}

.cart-btn{
  background:#111827;
  color:white;
}

.cart-btn:hover{
  background:#2563eb;
}

.buy-btn{
  background:#2563eb;
  color:white;
}

.buy-btn:hover{
  opacity:0.9;
}

.not-found{
  min-height:100vh;
  display:grid;
  place-items:center;
}

@media(max-width:900px){
  .product-container{
    flex-direction:column;
  }

  .content h1{
    font-size:2rem;
  }

  .content h2{
    font-size:2rem;
  }

  .buttons{
    flex-direction:column;
  }

  button{
    width:100%;
  }
}
</style>