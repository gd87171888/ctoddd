<template>
  <div class="order-list">
    <el-card>
      <el-tabs v-model="activeTab" @tab-click="handleTabClick">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待支付" name="pending_payment" />
        <el-tab-pane label="待发货" name="pending_shipment" />
        <el-tab-pane label="已发货" name="shipped" />
        <el-tab-pane label="已完成" name="completed" />
        <el-tab-pane label="已取消" name="cancelled" />
      </el-tabs>

      <el-table :data="tableData" border style="width: 100%">
        <el-table-column prop="orderNo" label="订单号" width="180" />
        <el-table-column label="商品信息" width="300">
          <template #default="scope">
            <div v-for="item in scope.row.items" :key="item.id" class="order-item">
              <span>{{ item.productName }} x {{ item.quantity }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="actualAmount" label="实付金额" width="120">
          <template #default="scope">
            ¥{{ scope.row.actualAmount }}
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="receiverName" label="收货人" width="120" />
        <el-table-column prop="createdAt" label="下单时间" width="180" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="scope">
            <el-button
              v-if="scope.row.status === 'pending_shipment'"
              size="small"
              type="primary"
              @click="handleShip(scope.row)"
            >
              发货
            </el-button>
            <el-button size="small" @click="handleDetail(scope.row)">
              详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.limit"
        :total="pagination.total"
        layout="total, sizes, prev, pager, next"
        class="mt-20"
        @size-change="loadData"
        @current-change="loadData"
      />
    </el-card>

    <!-- 发货对话框 -->
    <el-dialog v-model="shipDialogVisible" title="发货" width="500px">
      <el-form :model="shipForm" label-width="100px">
        <el-form-item label="快递公司">
          <el-input v-model="shipForm.expressCompany" placeholder="请输入快递公司" />
        </el-form-item>
        <el-form-item label="快递单号">
          <el-input v-model="shipForm.expressNo" placeholder="请输入快递单号" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="shipDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmShip">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import request from '@/utils/request';

const router = useRouter();

const activeTab = ref('all');
const tableData = ref([]);
const shipDialogVisible = ref(false);
const currentOrder = ref(null);

const pagination = reactive({
  page: 1,
  limit: 10,
  total: 0,
});

const shipForm = reactive({
  expressCompany: '',
  expressNo: '',
});

onMounted(() => {
  loadData();
});

async function loadData() {
  try {
    const params = {
      page: pagination.page,
      limit: pagination.limit,
    };
    
    if (activeTab.value !== 'all') {
      params.status = activeTab.value;
    }
    
    const res = await request.get('/order/all', { params });
    
    tableData.value = res.data || [];
    pagination.total = res.total || 0;
  } catch (error) {
    console.error('加载数据失败', error);
  }
}

function handleTabClick() {
  pagination.page = 1;
  loadData();
}

function handleShip(row) {
  currentOrder.value = row;
  shipForm.expressCompany = '';
  shipForm.expressNo = '';
  shipDialogVisible.value = true;
}

async function confirmShip() {
  try {
    await request.patch(`/order/${currentOrder.value.id}/ship`, shipForm);
    ElMessage.success('发货成功');
    shipDialogVisible.value = false;
    loadData();
  } catch (error) {
    console.error('发货失败', error);
  }
}

function handleDetail(row) {
  router.push(`/order/detail/${row.id}`);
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
.order-list {
  padding: 0;
}

.order-item {
  padding: 5px 0;
}

.mt-20 {
  margin-top: 20px;
}
</style>
