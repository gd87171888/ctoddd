<template>
  <div class="coupon-list">
    <el-card>
      <el-button type="primary" @click="handleAdd" class="mb-20">添加优惠券</el-button>
      
      <el-table :data="tableData" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="优惠券名称" />
        <el-table-column label="类型" width="100">
          <template #default="scope">
            {{ scope.row.type === 'fixed' ? '满减' : '折扣' }}
          </template>
        </el-table-column>
        <el-table-column prop="value" label="优惠值" width="100" />
        <el-table-column prop="minAmount" label="最低消费" width="100">
          <template #default="scope">
            ¥{{ scope.row.minAmount }}
          </template>
        </el-table-column>
        <el-table-column label="使用情况" width="150">
          <template #default="scope">
            {{ scope.row.usedQuantity }} / {{ scope.row.totalQuantity }}
          </template>
        </el-table-column>
        <el-table-column label="有效期" width="200">
          <template #default="scope">
            {{ scope.row.startTime }} ~ {{ scope.row.endTime }}
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.isActive ? 'success' : 'danger'">
              {{ scope.row.isActive ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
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
import { ElMessage, ElMessageBox } from 'element-plus';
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
    const res = await request.get('/coupon', {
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

function handleAdd() {
  ElMessage.info('请完善优惠券添加功能');
}

function handleEdit(row) {
  ElMessage.info('请完善优惠券编辑功能');
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm('确认删除该优惠券吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    });
    
    await request.delete(`/coupon/${row.id}`);
    
    ElMessage.success('删除成功');
    loadData();
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败', error);
    }
  }
}
</script>

<style scoped>
.coupon-list {
  padding: 0;
}

.mb-20 {
  margin-bottom: 20px;
}

.mt-20 {
  margin-top: 20px;
}
</style>
