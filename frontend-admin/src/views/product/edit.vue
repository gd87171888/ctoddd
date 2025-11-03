<template>
  <div class="product-edit">
    <el-card>
      <template #header>
        <span>{{ isEdit ? '编辑商品' : '添加商品' }}</span>
      </template>
      
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="120px"
      >
        <el-form-item label="商品名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入商品名称" />
        </el-form-item>
        
        <el-form-item label="商品分类" prop="categoryId">
          <el-select v-model="form.categoryId" placeholder="请选择分类">
            <el-option
              v-for="item in categories"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="商品价格" prop="price">
          <el-input-number v-model="form.price" :min="0" :precision="2" />
        </el-form-item>
        
        <el-form-item label="原价">
          <el-input-number v-model="form.originalPrice" :min="0" :precision="2" />
        </el-form-item>
        
        <el-form-item label="商品库存" prop="stock">
          <el-input-number v-model="form.stock" :min="0" />
        </el-form-item>
        
        <el-form-item label="商品描述">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="请输入商品描述"
          />
        </el-form-item>
        
        <el-form-item label="是否推荐">
          <el-switch v-model="form.isRecommended" />
        </el-form-item>
        
        <el-form-item label="商品图片">
          <el-button type="primary" @click="handleUpload">上传图片</el-button>
          <div class="image-list">
            <div v-for="(img, index) in form.images" :key="index" class="image-item">
              <el-image :src="img" fit="cover" />
              <el-button
                size="small"
                type="danger"
                circle
                @click="removeImage(index)"
              >
                <el-icon><Close /></el-icon>
              </el-button>
            </div>
          </div>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">提交</el-button>
          <el-button @click="handleCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import request from '@/utils/request';

const router = useRouter();
const route = useRoute();

const formRef = ref(null);
const categories = ref([]);

const form = reactive({
  name: '',
  categoryId: null,
  price: 0,
  originalPrice: 0,
  stock: 0,
  description: '',
  images: [],
  isRecommended: false,
});

const rules = {
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  categoryId: [{ required: true, message: '请选择商品分类', trigger: 'change' }],
  price: [{ required: true, message: '请输入商品价格', trigger: 'blur' }],
  stock: [{ required: true, message: '请输入商品库存', trigger: 'blur' }],
};

const isEdit = computed(() => !!route.params.id);

onMounted(() => {
  loadCategories();
  if (isEdit.value) {
    loadProduct();
  }
});

async function loadCategories() {
  try {
    const res = await request.get('/category');
    categories.value = res || [];
  } catch (error) {
    console.error('加载分类失败', error);
  }
}

async function loadProduct() {
  try {
    const res = await request.get(`/product/${route.params.id}`);
    Object.assign(form, res);
  } catch (error) {
    console.error('加载商品失败', error);
  }
}

function handleUpload() {
  ElMessage.info('请先完善文件上传功能');
}

function removeImage(index) {
  form.images.splice(index, 1);
}

async function handleSubmit() {
  try {
    await formRef.value.validate();
    
    if (isEdit.value) {
      await request.patch(`/product/${route.params.id}`, form);
      ElMessage.success('更新成功');
    } else {
      await request.post('/product', form);
      ElMessage.success('创建成功');
    }
    
    router.push('/product/list');
  } catch (error) {
    console.error('提交失败', error);
  }
}

function handleCancel() {
  router.back();
}
</script>

<style scoped>
.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
}

.image-item {
  position: relative;
  width: 100px;
  height: 100px;
}

.image-item .el-image {
  width: 100%;
  height: 100%;
  border-radius: 4px;
}

.image-item .el-button {
  position: absolute;
  top: -8px;
  right: -8px;
}
</style>
