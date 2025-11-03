<template>
  <div class="product-list">
    <el-card>
      <div class="search-bar">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-input
              v-model="searchForm.keyword"
              placeholder="搜索商品名称"
              clearable
            />
          </el-col>
          <el-col :span="6">
            <el-select v-model="searchForm.categoryId" placeholder="选择分类" clearable>
              <el-option
                v-for="item in categories"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-col>
          <el-col :span="12">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="handleReset">重置</el-button>
            <el-button type="success" @click="handleAdd">添加商品</el-button>
          </el-col>
        </el-row>
      </div>
    </el-card>

    <el-card class="mt-20">
      <el-table :data="tableData" border style="width: 100%">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column label="商品图片" width="100">
          <template #default="scope">
            <el-image
              v-if="scope.row.images && scope.row.images.length"
              :src="scope.row.images[0]"
              style="width: 60px; height: 60px"
              fit="cover"
            />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="商品名称" />
        <el-table-column prop="price" label="价格" width="100">
          <template #default="scope">
            ¥{{ scope.row.price }}
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" width="100" />
        <el-table-column prop="sales" label="销量" width="100" />
        <el-table-column label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.isActive ? 'success' : 'danger'">
              {{ scope.row.isActive ? '上架' : '下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="推荐" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.isRecommended ? 'success' : 'info'">
              {{ scope.row.isRecommended ? '是' : '否' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button
              size="small"
              type="danger"
              @click="handleDelete(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.limit"
        :total="pagination.total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        class="mt-20"
        @size-change="loadData"
        @current-change="loadData"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import request from '@/utils/request';

const router = useRouter();

const searchForm = reactive({
  keyword: '',
  categoryId: null,
});

const pagination = reactive({
  page: 1,
  limit: 10,
  total: 0,
});

const categories = ref([]);
const tableData = ref([]);

onMounted(() => {
  loadData();
  loadCategories();
});

async function loadData() {
  try {
    const params = {
      page: pagination.page,
      limit: pagination.limit,
      keyword: searchForm.keyword,
      categoryId: searchForm.categoryId,
    };
    
    const res = await request.get('/product', { params });
    
    tableData.value = res.data || [];
    pagination.total = res.total || 0;
  } catch (error) {
    console.error('加载数据失败', error);
  }
}

async function loadCategories() {
  try {
    const res = await request.get('/category');
    categories.value = res || [];
  } catch (error) {
    console.error('加载分类失败', error);
  }
}

function handleSearch() {
  pagination.page = 1;
  loadData();
}

function handleReset() {
  searchForm.keyword = '';
  searchForm.categoryId = null;
  pagination.page = 1;
  loadData();
}

function handleAdd() {
  router.push('/product/add');
}

function handleEdit(row) {
  router.push(`/product/edit/${row.id}`);
}

async function handleDelete(row) {
  try {
    await ElMessageBox.confirm('确认删除该商品吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    });
    
    await request.delete(`/product/${row.id}`);
    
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
.product-list {
  padding: 0;
}

.search-bar {
  margin-bottom: 0;
}

.mt-20 {
  margin-top: 20px;
}
</style>
