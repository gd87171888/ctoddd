<template>
  <div class="user-list">
    <el-card>
      <el-table :data="tableData" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="phone" label="手机号" width="150" />
        <el-table-column prop="nickname" label="昵称" />
        <el-table-column prop="memberLevel" label="会员等级" width="120" />
        <el-table-column prop="points" label="积分" width="100" />
        <el-table-column prop="totalSpent" label="累计消费" width="120">
          <template #default="scope">
            ¥{{ scope.row.totalSpent }}
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="注册时间" width="180" />
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.limit"
        :total="pagination.total"
        layout="total, prev, pager, next"
        class="mt-20"
        @size-change="loadData"
        @current-change="loadData"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import request from '@/utils/request';

const tableData = ref([]);

const pagination = reactive({
  page: 1,
  limit: 10,
  total: 0,
});

onMounted(() => {
  loadData();
});

async function loadData() {
  try {
    const res = await request.get('/user', {
      params: {
        page: pagination.page,
        limit: pagination.limit,
      },
    });
    
    tableData.value = res.data || [];
    pagination.total = res.total || 0;
  } catch (error) {
    console.error('加载数据失败', error);
  }
}
</script>

<style scoped>
.user-list {
  padding: 0;
}

.mt-20 {
  margin-top: 20px;
}
</style>
