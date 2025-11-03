<template>
  <div class="order-detail">
    <el-card>
      <template #header>
        <span>订单详情</span>
      </template>
      
      <el-descriptions :column="2" border>
        <el-descriptions-item label="订单号">{{ order.orderNo }}</el-descriptions-item>
        <el-descriptions-item label="订单状态">
          <el-tag :type="getStatusType(order.status)">
            {{ getStatusText(order.status) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="下单时间">{{ order.createdAt }}</el-descriptions-item>
        <el-descriptions-item label="支付时间">{{ order.paymentTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="订单总额">¥{{ order.totalAmount }}</el-descriptions-item>
        <el-descriptions-item label="优惠金额">¥{{ order.discountAmount }}</el-descriptions-item>
        <el-descriptions-item label="实付金额">¥{{ order.actualAmount }}</el-descriptions-item>
        <el-descriptions-item label="支付方式">{{ order.paymentMethod || '-' }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card class="mt-20">
      <template #header>
        <span>收货信息</span>
      </template>
      
      <el-descriptions :column="2" border>
        <el-descriptions-item label="收货人">{{ order.receiverName }}</el-descriptions-item>
        <el-descriptions-item label="联系电话">{{ order.receiverPhone }}</el-descriptions-item>
        <el-descriptions-item label="收货地址" :span="2">
          {{ order.receiverAddress }}
        </el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card class="mt-20">
      <template #header>
        <span>商品信息</span>
      </template>
      
      <el-table :data="order.items" border>
        <el-table-column prop="productName" label="商品名称" />
        <el-table-column prop="price" label="单价" width="120">
          <template #default="scope">
            ¥{{ scope.row.price }}
          </template>
        </el-table-column>
        <el-table-column prop="quantity" label="数量" width="100" />
        <el-table-column prop="size" label="尺码" width="100" />
        <el-table-column prop="subtotal" label="小计" width="120">
          <template #default="scope">
            ¥{{ scope.row.subtotal }}
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-card v-if="order.expressCompany" class="mt-20">
      <template #header>
        <span>物流信息</span>
      </template>
      
      <el-descriptions :column="2" border>
        <el-descriptions-item label="快递公司">{{ order.expressCompany }}</el-descriptions-item>
        <el-descriptions-item label="快递单号">{{ order.expressNo }}</el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import request from '@/utils/request';

const route = useRoute();

const order = ref({
  items: [],
});

onMounted(() => {
  loadOrder();
});

async function loadOrder() {
  try {
    const res = await request.get(`/order/${route.params.id}`);
    order.value = res;
  } catch (error) {
    console.error('加载订单失败', error);
  }
}

function getStatusType(status) {
  const types = {
    pending_payment: 'warning',
    pending_shipment: 'primary',
    shipped: 'success',
    completed: 'success',
    cancelled: 'info',
  };
  return types[status] || 'info';
}

function getStatusText(status) {
  const texts = {
    pending_payment: '待支付',
    pending_shipment: '待发货',
    shipped: '已发货',
    completed: '已完成',
    cancelled: '已取消',
  };
  return texts[status] || status;
}
</script>

<style scoped>
.order-detail {
  padding: 0;
}

.mt-20 {
  margin-top: 20px;
}
</style>
