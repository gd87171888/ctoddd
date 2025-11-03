<template>
  <div class="category-list">
    <el-card>
      <el-button type="primary" @click="handleAdd" class="mb-20">添加分类</el-button>
      
      <el-table :data="tableData" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="分类名称" />
        <el-table-column label="所属学校">
          <template #default="scope">
            {{ scope.row.school?.name || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" />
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
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import request from '@/utils/request';

const tableData = ref([]);

onMounted(() => {
  loadData();
});

async function loadData() {
  try {
    const res = await request.get('/category');
    tableData.value = res || [];
  } catch (error) {
    console.error('加载数据失败', error);
  }
}

function handleAdd() {
  ElMessage.info('请完善分类添加功能');
}

function handleEdit(row) {
  ElMessage.info('请完善分类编辑功能');
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm('确认删除该分类吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    });
    
    await request.delete(`/category/${row.id}`);
    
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
.category-list {
  padding: 0;
}

.mb-20 {
  margin-bottom: 20px;
}
</style>
