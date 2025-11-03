<template>
  <view class="container">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <input 
        class="search-input" 
        type="text" 
        placeholder="搜索学校名或商品名"
        @confirm="handleSearch"
        v-model="searchKeyword"
      />
    </view>

    <!-- 轮播图 -->
    <swiper class="banner" indicator-dots autoplay circular>
      <swiper-item v-for="(item, index) in banners" :key="index">
        <image :src="item" mode="aspectFill"></image>
      </swiper-item>
    </swiper>

    <!-- 学校专区 -->
    <view class="section">
      <view class="section-title">学校专区</view>
      <view class="school-list">
        <view 
          class="school-item" 
          v-for="school in schools" 
          :key="school.id"
          @click="goToSchool(school.id)"
        >
          <image :src="school.logo || '/static/default-school.png'" mode="aspectFit"></image>
          <text>{{ school.name }}</text>
        </view>
      </view>
    </view>

    <!-- 推荐商品 -->
    <view class="section">
      <view class="section-title">推荐商品</view>
      <view class="product-list">
        <view 
          class="product-item" 
          v-for="product in products" 
          :key="product.id"
          @click="goToProduct(product.id)"
        >
          <image :src="product.images[0]" mode="aspectFill"></image>
          <view class="product-info">
            <text class="product-name">{{ product.name }}</text>
            <view class="product-price">
              <text class="price">¥{{ product.price }}</text>
              <text class="sales">已售{{ product.sales }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getRecommendedProducts } from '../../api/product.js';

const searchKeyword = ref('');
const banners = ref([
  '/static/banner1.jpg',
  '/static/banner2.jpg',
  '/static/banner3.jpg'
]);
const schools = ref([]);
const products = ref([]);

onMounted(() => {
  loadData();
});

async function loadData() {
  try {
    const res = await getRecommendedProducts(10);
    products.value = res;
  } catch (error) {
    console.error('加载数据失败', error);
  }
}

function handleSearch() {
  if (!searchKeyword.value.trim()) return;
  uni.navigateTo({
    url: `/pages/search/search?keyword=${searchKeyword.value}`
  });
}

function goToSchool(schoolId) {
  uni.navigateTo({
    url: `/pages/category/category?schoolId=${schoolId}`
  });
}

function goToProduct(productId) {
  uni.navigateTo({
    url: `/pages/product/detail?id=${productId}`
  });
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #f8f8f8;
}

.search-bar {
  padding: 20rpx;
  background-color: #fff;
}

.search-input {
  height: 70rpx;
  background-color: #f5f5f5;
  border-radius: 35rpx;
  padding: 0 30rpx;
}

.banner {
  height: 300rpx;
  margin-bottom: 20rpx;
}

.banner image {
  width: 100%;
  height: 100%;
}

.section {
  margin-bottom: 20rpx;
  background-color: #fff;
  padding: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
}

.school-list {
  display: flex;
  flex-wrap: wrap;
}

.school-item {
  width: 25%;
  text-align: center;
  margin-bottom: 20rpx;
}

.school-item image {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
}

.school-item text {
  display: block;
  font-size: 24rpx;
  margin-top: 10rpx;
}

.product-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.product-item {
  width: 48%;
  margin-bottom: 20rpx;
  background-color: #fff;
  border-radius: 10rpx;
  overflow: hidden;
}

.product-item image {
  width: 100%;
  height: 300rpx;
}

.product-info {
  padding: 20rpx;
}

.product-name {
  font-size: 28rpx;
  display: block;
  margin-bottom: 10rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-price {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  color: #ff0000;
  font-size: 32rpx;
  font-weight: bold;
}

.sales {
  color: #999;
  font-size: 24rpx;
}
</style>
